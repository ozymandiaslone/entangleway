(ns entangleway.core
  (:require [reagent.core :as r]
            [reagent.dom :as rdom]
            ["d3" :as d3]))

;; --- Graph state ---
(defonce params (r/atom {:d-thresh 3 :p-spawn 0.1 :p-rewire 0.05
                         :spawn-size [2 5]}))

(defn make-node [id] {:id id})
(defn make-edge [src dst] {:source src :target dst})

(defonce state (r/atom {:nodes [] :edges [] :next-id 0}))

;; --- Helpers ---
(defn rand-int-between [a b]
  (+ a (cljs.core/rand-int (inc (- b a)))))

(defn neighbors [edges id]
  (->> edges
       (filter #(or (= (:source %) id) (= (:target %) id)))
       (map #(if (= (:source %) id) (:target %) (:source %)))
       set))

(defn degree [edges id] (count (neighbors edges id)))

;; --- Automaton rules ---
(defn spawn-group [s]
  (if (< (rand) (:p-spawn @params))
    (let [n (rand-int-between (first (:spawn-size @params))
                              (second (:spawn-size @params)))
          new-ids (range (:next-id s) (+ (:next-id s) n))
          new-nodes (mapv make-node new-ids)
          new-edges (for [i new-ids, j new-ids :when (< i j)]
                      (make-edge i j))]
      (-> s
          (update :nodes into new-nodes)
          (update :edges into new-edges)
          (update :next-id + n)))
    s))

(defn rewire-edges [s]
  (let [ids (map :id (:nodes s))]
    (if (empty? ids)
      s
      (assoc s :edges
             (mapv (fn [{:keys [source target] :as e}]
                     (if (< (rand) (:p-rewire @params))
                       (make-edge source (rand-nth ids))
                       e))
                   (:edges s))))))

(defn annihilate [s]
  (let [kill-set (->> (:nodes s)
                      (filter #(> (degree (:edges s) (:id %))
                                  (:d-thresh @params)))
                      (mapcat #(conj (neighbors (:edges s) (:id %))
                                     (:id %)))
                      set)]
    (-> s
        (assoc :nodes (vec (remove #(kill-set (:id %)) (:nodes s))))
        (assoc :edges (vec (remove #(or (kill-set (:source %))
                                        (kill-set (:target %)))
                                   (:edges s)))))))

(defn step [s]
  (-> s spawn-group rewire-edges annihilate))

;; --- Visualization ---
(defn graph-view []
  (r/create-class
   {:component-did-mount
    (fn [this]
      (let [svg (-> d3 (.select (rdom/dom-node this)))
            width 600
            height 600
            sim (atom nil)]
        
        ;; Store simulation reference
        (reset! sim
                (-> (d3/forceSimulation)
                    (.force "link" (-> (d3/forceLink)
                                       (.id #(.-id %))
                                       (.distance 30)))
                    (.force "charge" (.strength (d3/forceManyBody) -100))
                    (.force "center" (d3/forceCenter (/ width 2) (/ height 2)))))
        
        ;; Watch for state changes and update visualization
        (add-watch state ::viz
                   (fn [_ _ _ new-state]
                     (let [nodes (clj->js (:nodes new-state))
                           links (clj->js (:edges new-state))]
                       
                       ;; Update links
                       (-> svg (.selectAll "line.link")
                           (.data links)
                           (.join "line")
                           (.attr "class" "link")
                           (.style "stroke" "#999")
                           (.style "stroke-opacity" 0.6)
                           (.style "stroke-width" 2))
                       
                       ;; Update nodes
                       (-> svg (.selectAll "circle.node")
                           (.data nodes)
                           (.join "circle")
                           (.attr "class" "node")
                           (.attr "r" 5)
                           (.style "fill" "#69b3a2"))
                       
                       ;; Update simulation
                       (-> @sim
                           (.nodes nodes)
                           (.on "tick"
                                (fn []
                                  (-> svg (.selectAll "line.link")
                                      (.attr "x1" #(.. % -source -x))
                                      (.attr "y1" #(.. % -source -y))
                                      (.attr "x2" #(.. % -target -x))
                                      (.attr "y2" #(.. % -target -y)))
                                  (-> svg (.selectAll "circle.node")
                                      (.attr "cx" #(.-x %))
                                      (.attr "cy" #(.-y %))))))
                       
                       ;; Update link force
                       (-> (.force @sim "link")
                           (.links links))
                       
                       ;; Restart simulation
                       (-> @sim (.alpha 0.3) (.restart)))))))
    
    :component-will-unmount
    (fn [_]
      (remove-watch state ::viz))
    
    :reagent-render
    (fn [] 
      [:svg {:width 600 :height 600
             :style {:border "1px solid #ccc"}}])}))

;; --- Controls ---
(defn param-slider [label key min max step]
  [:div {:style {:margin-bottom "10px"}}
   [:label {:style {:display "inline-block" :width "150px"}} label ": "]
   [:input {:type "range"
            :min min :max max :step step
            :value (get @params key)
            :on-change #(swap! params assoc key
                               (js/parseFloat (.. % -target -value)))}]
   [:span {:style {:margin-left "10px"}} 
    (str (get @params key))]])

(defn controls []
  [:div {:style {:padding "20px"}}
   [:h3 "Parameters"]
   [param-slider "Degree threshold" :d-thresh 1 10 1]
   [param-slider "Spawn probability" :p-spawn 0 1 0.01]
   [param-slider "Rewire probability" :p-rewire 0 1 0.01]
   [:button {:on-click #(swap! state step)
             :style {:margin-top "10px"}}
    "Step Once"]])

;; --- App root ---
(defn app []
  [:div
   [:h1 "Entangleway Network Automaton"]
   [controls]
   [graph-view]])

(defn init []
  ;; Use render instead of deprecated render function
  (rdom/render [app] (.getElementById js/document "app"))
  ;; Start automatic stepping
  (js/setInterval #(swap! state step) 1000))

;; Call init when loaded
(init)
