goog.provide('reagent.dom');
var module$node_modules$react_dom$index=shadow.js.require("module$node_modules$react_dom$index", {});
if((typeof reagent !== 'undefined') && (typeof reagent.dom !== 'undefined') && (typeof reagent.dom.roots !== 'undefined')){
} else {
reagent.dom.roots = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
reagent.dom.unmount_comp = (function reagent$dom$unmount_comp(container){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(reagent.dom.roots,cljs.core.dissoc,container);

return module$node_modules$react_dom$index.unmountComponentAtNode(container);
});
reagent.dom.render_comp = (function reagent$dom$render_comp(comp,container,callback){
var _STAR_always_update_STAR__orig_val__11953 = reagent.impl.util._STAR_always_update_STAR_;
var _STAR_always_update_STAR__temp_val__11954 = true;
(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__temp_val__11954);

try{return module$node_modules$react_dom$index.render((comp.cljs$core$IFn$_invoke$arity$0 ? comp.cljs$core$IFn$_invoke$arity$0() : comp.call(null)),container,(function (){
var _STAR_always_update_STAR__orig_val__11955 = reagent.impl.util._STAR_always_update_STAR_;
var _STAR_always_update_STAR__temp_val__11956 = false;
(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__temp_val__11956);

try{cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(reagent.dom.roots,cljs.core.assoc,container,comp);

reagent.impl.batching.flush_after_render();

if((!((callback == null)))){
return (callback.cljs$core$IFn$_invoke$arity$0 ? callback.cljs$core$IFn$_invoke$arity$0() : callback.call(null));
} else {
return null;
}
}finally {(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__orig_val__11955);
}}));
}finally {(reagent.impl.util._STAR_always_update_STAR_ = _STAR_always_update_STAR__orig_val__11953);
}});
reagent.dom.re_render_component = (function reagent$dom$re_render_component(comp,container){
return reagent.dom.render_comp(comp,container,null);
});
/**
 * Render a Reagent component into the DOM. The first argument may be
 *   either a vector (using Reagent's Hiccup syntax), or a React element.
 *   The second argument should be a DOM node.
 * 
 *   Optionally takes a callback that is called when the component is in place.
 * 
 *   Returns the mounted component instance.
 */
reagent.dom.render = (function reagent$dom$render(var_args){
var G__11985 = arguments.length;
switch (G__11985) {
case 2:
return reagent.dom.render.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return reagent.dom.render.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(reagent.dom.render.cljs$core$IFn$_invoke$arity$2 = (function (comp,container){
return reagent.dom.render.cljs$core$IFn$_invoke$arity$3(comp,container,reagent.impl.template._STAR_current_default_compiler_STAR_);
}));

(reagent.dom.render.cljs$core$IFn$_invoke$arity$3 = (function (comp,container,callback_or_compiler){
reagent.ratom.flush_BANG_();

var vec__11988 = ((cljs.core.map_QMARK_(callback_or_compiler))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"compiler","compiler",-267926731).cljs$core$IFn$_invoke$arity$1(callback_or_compiler),new cljs.core.Keyword(null,"callback","callback",-705136228).cljs$core$IFn$_invoke$arity$1(callback_or_compiler)], null):((cljs.core.fn_QMARK_(callback_or_compiler))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [reagent.impl.template._STAR_current_default_compiler_STAR_,callback_or_compiler], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [callback_or_compiler,null], null)
));
var compiler = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11988,(0),null);
var callback = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11988,(1),null);
var f = (function (){
return reagent.impl.protocols.as_element(compiler,((cljs.core.fn_QMARK_(comp))?(comp.cljs$core$IFn$_invoke$arity$0 ? comp.cljs$core$IFn$_invoke$arity$0() : comp.call(null)):comp));
});
return reagent.dom.render_comp(f,container,callback);
}));

(reagent.dom.render.cljs$lang$maxFixedArity = 3);

/**
 * Remove a component from the given DOM node.
 */
reagent.dom.unmount_component_at_node = (function reagent$dom$unmount_component_at_node(container){
return reagent.dom.unmount_comp(container);
});
/**
 * Returns the root DOM node of a mounted component.
 */
reagent.dom.dom_node = (function reagent$dom$dom_node(this$){
return module$node_modules$react_dom$index.findDOMNode(this$);
});
/**
 * Force re-rendering of all mounted Reagent components. This is
 *   probably only useful in a development environment, when you want to
 *   update components in response to some dynamic changes to code.
 * 
 *   Note that force-update-all may not update root components. This
 *   happens if a component 'foo' is mounted with `(render [foo])` (since
 *   functions are passed by value, and not by reference, in
 *   ClojureScript). To get around this you'll have to introduce a layer
 *   of indirection, for example by using `(render [#'foo])` instead.
 */
reagent.dom.force_update_all = (function reagent$dom$force_update_all(){
reagent.ratom.flush_BANG_();

var seq__11996_12015 = cljs.core.seq(cljs.core.deref(reagent.dom.roots));
var chunk__11997_12016 = null;
var count__11998_12017 = (0);
var i__11999_12018 = (0);
while(true){
if((i__11999_12018 < count__11998_12017)){
var vec__12006_12019 = chunk__11997_12016.cljs$core$IIndexed$_nth$arity$2(null,i__11999_12018);
var container_12020 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12006_12019,(0),null);
var comp_12021 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12006_12019,(1),null);
reagent.dom.re_render_component(comp_12021,container_12020);


var G__12022 = seq__11996_12015;
var G__12023 = chunk__11997_12016;
var G__12024 = count__11998_12017;
var G__12025 = (i__11999_12018 + (1));
seq__11996_12015 = G__12022;
chunk__11997_12016 = G__12023;
count__11998_12017 = G__12024;
i__11999_12018 = G__12025;
continue;
} else {
var temp__5823__auto___12026 = cljs.core.seq(seq__11996_12015);
if(temp__5823__auto___12026){
var seq__11996_12027__$1 = temp__5823__auto___12026;
if(cljs.core.chunked_seq_QMARK_(seq__11996_12027__$1)){
var c__5548__auto___12028 = cljs.core.chunk_first(seq__11996_12027__$1);
var G__12029 = cljs.core.chunk_rest(seq__11996_12027__$1);
var G__12030 = c__5548__auto___12028;
var G__12031 = cljs.core.count(c__5548__auto___12028);
var G__12032 = (0);
seq__11996_12015 = G__12029;
chunk__11997_12016 = G__12030;
count__11998_12017 = G__12031;
i__11999_12018 = G__12032;
continue;
} else {
var vec__12009_12033 = cljs.core.first(seq__11996_12027__$1);
var container_12034 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12009_12033,(0),null);
var comp_12035 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12009_12033,(1),null);
reagent.dom.re_render_component(comp_12035,container_12034);


var G__12036 = cljs.core.next(seq__11996_12027__$1);
var G__12037 = null;
var G__12038 = (0);
var G__12039 = (0);
seq__11996_12015 = G__12036;
chunk__11997_12016 = G__12037;
count__11998_12017 = G__12038;
i__11999_12018 = G__12039;
continue;
}
} else {
}
}
break;
}

return reagent.impl.batching.flush_after_render();
});

//# sourceMappingURL=reagent.dom.js.map
