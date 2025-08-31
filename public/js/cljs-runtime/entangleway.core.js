goog.provide('entangleway.core');
var module$node_modules$d3$src$index=shadow.js.require("module$node_modules$d3$src$index", {});
if((typeof entangleway !== 'undefined') && (typeof entangleway.core !== 'undefined') && (typeof entangleway.core.params !== 'undefined')){
} else {
entangleway.core.params = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"d-thresh","d-thresh",-463380648),(3),new cljs.core.Keyword(null,"p-spawn","p-spawn",-778810202),0.1,new cljs.core.Keyword(null,"p-rewire","p-rewire",-765541550),0.05,new cljs.core.Keyword(null,"spawn-size","spawn-size",-2079792159),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(2),(5)], null)], null));
}
entangleway.core.make_node = (function entangleway$core$make_node(id){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"id","id",-1388402092),id], null);
});
entangleway.core.make_edge = (function entangleway$core$make_edge(src,dst){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"source","source",-433931539),src,new cljs.core.Keyword(null,"target","target",253001721),dst], null);
});
if((typeof entangleway !== 'undefined') && (typeof entangleway.core !== 'undefined') && (typeof entangleway.core.state !== 'undefined')){
} else {
entangleway.core.state = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"nodes","nodes",-2099585805),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"edges","edges",-694791395),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"next-id","next-id",-224240762),(0)], null));
}
entangleway.core.rand_int_between = (function entangleway$core$rand_int_between(a,b){
return (a + cljs.core.rand_int(((b - a) + (1))));
});
entangleway.core.neighbors = (function entangleway$core$neighbors(edges,id){
return cljs.core.set(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__12174_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"source","source",-433931539).cljs$core$IFn$_invoke$arity$1(p1__12174_SHARP_),id)){
return new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(p1__12174_SHARP_);
} else {
return new cljs.core.Keyword(null,"source","source",-433931539).cljs$core$IFn$_invoke$arity$1(p1__12174_SHARP_);
}
}),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__12173_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"source","source",-433931539).cljs$core$IFn$_invoke$arity$1(p1__12173_SHARP_),id)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(p1__12173_SHARP_),id)));
}),edges)));
});
entangleway.core.degree = (function entangleway$core$degree(edges,id){
return cljs.core.count(entangleway.core.neighbors(edges,id));
});
entangleway.core.spawn_group = (function entangleway$core$spawn_group(s){
if((cljs.core.rand.cljs$core$IFn$_invoke$arity$0() < new cljs.core.Keyword(null,"p-spawn","p-spawn",-778810202).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(entangleway.core.params)))){
var n = entangleway.core.rand_int_between(cljs.core.first(new cljs.core.Keyword(null,"spawn-size","spawn-size",-2079792159).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(entangleway.core.params))),cljs.core.second(new cljs.core.Keyword(null,"spawn-size","spawn-size",-2079792159).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(entangleway.core.params))));
var new_ids = cljs.core.range.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"next-id","next-id",-224240762).cljs$core$IFn$_invoke$arity$1(s),(new cljs.core.Keyword(null,"next-id","next-id",-224240762).cljs$core$IFn$_invoke$arity$1(s) + n));
var new_nodes = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(entangleway.core.make_node,new_ids);
var new_edges = (function (){var iter__5503__auto__ = (function entangleway$core$spawn_group_$_iter__12175(s__12176){
return (new cljs.core.LazySeq(null,(function (){
var s__12176__$1 = s__12176;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__12176__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var i = cljs.core.first(xs__6383__auto__);
var iterys__5499__auto__ = ((function (s__12176__$1,i,xs__6383__auto__,temp__5823__auto__,n,new_ids,new_nodes){
return (function entangleway$core$spawn_group_$_iter__12175_$_iter__12177(s__12178){
return (new cljs.core.LazySeq(null,((function (s__12176__$1,i,xs__6383__auto__,temp__5823__auto__,n,new_ids,new_nodes){
return (function (){
var s__12178__$1 = s__12178;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__12178__$1);
if(temp__5823__auto____$1){
var s__12178__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__12178__$2)){
var c__5501__auto__ = cljs.core.chunk_first(s__12178__$2);
var size__5502__auto__ = cljs.core.count(c__5501__auto__);
var b__12180 = cljs.core.chunk_buffer(size__5502__auto__);
if((function (){var i__12179 = (0);
while(true){
if((i__12179 < size__5502__auto__)){
var j = cljs.core._nth(c__5501__auto__,i__12179);
if((i < j)){
cljs.core.chunk_append(b__12180,entangleway.core.make_edge(i,j));

var G__12198 = (i__12179 + (1));
i__12179 = G__12198;
continue;
} else {
var G__12199 = (i__12179 + (1));
i__12179 = G__12199;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__12180),entangleway$core$spawn_group_$_iter__12175_$_iter__12177(cljs.core.chunk_rest(s__12178__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__12180),null);
}
} else {
var j = cljs.core.first(s__12178__$2);
if((i < j)){
return cljs.core.cons(entangleway.core.make_edge(i,j),entangleway$core$spawn_group_$_iter__12175_$_iter__12177(cljs.core.rest(s__12178__$2)));
} else {
var G__12200 = cljs.core.rest(s__12178__$2);
s__12178__$1 = G__12200;
continue;
}
}
} else {
return null;
}
break;
}
});})(s__12176__$1,i,xs__6383__auto__,temp__5823__auto__,n,new_ids,new_nodes))
,null,null));
});})(s__12176__$1,i,xs__6383__auto__,temp__5823__auto__,n,new_ids,new_nodes))
;
var fs__5500__auto__ = cljs.core.seq(iterys__5499__auto__(new_ids));
if(fs__5500__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5500__auto__,entangleway$core$spawn_group_$_iter__12175(cljs.core.rest(s__12176__$1)));
} else {
var G__12201 = cljs.core.rest(s__12176__$1);
s__12176__$1 = G__12201;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5503__auto__(new_ids);
})();
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(s,new cljs.core.Keyword(null,"nodes","nodes",-2099585805),cljs.core.into,new_nodes),new cljs.core.Keyword(null,"edges","edges",-694791395),cljs.core.into,new_edges),new cljs.core.Keyword(null,"next-id","next-id",-224240762),cljs.core._PLUS_,n);
} else {
return s;
}
});
entangleway.core.rewire_edges = (function entangleway$core$rewire_edges(s){
var ids = cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"nodes","nodes",-2099585805).cljs$core$IFn$_invoke$arity$1(s));
if(cljs.core.empty_QMARK_(ids)){
return s;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(s,new cljs.core.Keyword(null,"edges","edges",-694791395),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p__12181){
var map__12182 = p__12181;
var map__12182__$1 = cljs.core.__destructure_map(map__12182);
var e = map__12182__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12182__$1,new cljs.core.Keyword(null,"source","source",-433931539));
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__12182__$1,new cljs.core.Keyword(null,"target","target",253001721));
if((cljs.core.rand.cljs$core$IFn$_invoke$arity$0() < new cljs.core.Keyword(null,"p-rewire","p-rewire",-765541550).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(entangleway.core.params)))){
return entangleway.core.make_edge(source,cljs.core.rand_nth(ids));
} else {
return e;
}
}),new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(s)));
}
});
entangleway.core.annihilate = (function entangleway$core$annihilate(s){
var kill_set = cljs.core.set(cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p1__12184_SHARP_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(entangleway.core.neighbors(new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(s),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p1__12184_SHARP_)),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p1__12184_SHARP_));
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__12183_SHARP_){
return (entangleway.core.degree(new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(s),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p1__12183_SHARP_)) > new cljs.core.Keyword(null,"d-thresh","d-thresh",-463380648).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(entangleway.core.params)));
}),new cljs.core.Keyword(null,"nodes","nodes",-2099585805).cljs$core$IFn$_invoke$arity$1(s))], 0)));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(s,new cljs.core.Keyword(null,"nodes","nodes",-2099585805),cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__12185_SHARP_){
var G__12187 = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p1__12185_SHARP_);
return (kill_set.cljs$core$IFn$_invoke$arity$1 ? kill_set.cljs$core$IFn$_invoke$arity$1(G__12187) : kill_set.call(null,G__12187));
}),new cljs.core.Keyword(null,"nodes","nodes",-2099585805).cljs$core$IFn$_invoke$arity$1(s)))),new cljs.core.Keyword(null,"edges","edges",-694791395),cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__12186_SHARP_){
var or__5025__auto__ = (function (){var G__12188 = new cljs.core.Keyword(null,"source","source",-433931539).cljs$core$IFn$_invoke$arity$1(p1__12186_SHARP_);
return (kill_set.cljs$core$IFn$_invoke$arity$1 ? kill_set.cljs$core$IFn$_invoke$arity$1(G__12188) : kill_set.call(null,G__12188));
})();
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
var G__12189 = new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(p1__12186_SHARP_);
return (kill_set.cljs$core$IFn$_invoke$arity$1 ? kill_set.cljs$core$IFn$_invoke$arity$1(G__12189) : kill_set.call(null,G__12189));
}
}),new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(s))));
});
entangleway.core.step = (function entangleway$core$step(s){
return entangleway.core.annihilate(entangleway.core.rewire_edges(entangleway.core.spawn_group(s)));
});
entangleway.core.graph_view = (function entangleway$core$graph_view(){
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (this$){
var svg = module$node_modules$d3$src$index.select(reagent.dom.dom_node(this$));
var width = (600);
var height = (600);
var sim = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
cljs.core.reset_BANG_(sim,module$node_modules$d3$src$index.forceSimulation().force("link",module$node_modules$d3$src$index.forceLink().id((function (p1__12190_SHARP_){
return p1__12190_SHARP_.id;
})).distance((30))).force("charge",module$node_modules$d3$src$index.forceManyBody().strength((-100))).force("center",module$node_modules$d3$src$index.forceCenter((width / (2)),(height / (2)))));

return cljs.core.add_watch(entangleway.core.state,new cljs.core.Keyword("entangleway.core","viz","entangleway.core/viz",474921143),(function (_,___$1,___$2,new_state){
var nodes = cljs.core.clj__GT_js(new cljs.core.Keyword(null,"nodes","nodes",-2099585805).cljs$core$IFn$_invoke$arity$1(new_state));
var links = cljs.core.clj__GT_js(new cljs.core.Keyword(null,"edges","edges",-694791395).cljs$core$IFn$_invoke$arity$1(new_state));
svg.selectAll("line.link").data(links).join("line").attr("class","link").style("stroke","#999").style("stroke-opacity",0.6).style("stroke-width",(2));

svg.selectAll("circle.node").data(nodes).join("circle").attr("class","node").attr("r",(5)).style("fill","#69b3a2");

cljs.core.deref(sim).nodes(nodes).on("tick",(function (){
svg.selectAll("line.link").attr("x1",(function (p1__12191_SHARP_){
return p1__12191_SHARP_.source.x;
})).attr("y1",(function (p1__12192_SHARP_){
return p1__12192_SHARP_.source.y;
})).attr("x2",(function (p1__12193_SHARP_){
return p1__12193_SHARP_.target.x;
})).attr("y2",(function (p1__12194_SHARP_){
return p1__12194_SHARP_.target.y;
}));

return svg.selectAll("circle.node").attr("cx",(function (p1__12195_SHARP_){
return p1__12195_SHARP_.x;
})).attr("cy",(function (p1__12196_SHARP_){
return p1__12196_SHARP_.y;
}));
}));

cljs.core.deref(sim).force("link").links(links);

return cljs.core.deref(sim).alpha(0.3).restart();
}));
}),new cljs.core.Keyword(null,"component-will-unmount","component-will-unmount",-2058314698),(function (_){
return cljs.core.remove_watch(entangleway.core.state,new cljs.core.Keyword("entangleway.core","viz","entangleway.core/viz",474921143));
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"width","width",-384071477),(600),new cljs.core.Keyword(null,"height","height",1025178622),(600),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"border","border",1444987323),"1px solid #ccc"], null)], null)], null);
})], null));
});
entangleway.core.param_slider = (function entangleway$core$param_slider(label,key,min,max,step){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin-bottom","margin-bottom",388334941),"10px"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"display","display",242065432),"inline-block",new cljs.core.Keyword(null,"width","width",-384071477),"150px"], null)], null),label,": "], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"range",new cljs.core.Keyword(null,"min","min",444991522),min,new cljs.core.Keyword(null,"max","max",61366548),max,new cljs.core.Keyword(null,"step","step",1288888124),step,new cljs.core.Keyword(null,"value","value",305978217),cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(entangleway.core.params),key),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__12197_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(entangleway.core.params,cljs.core.assoc,key,parseFloat(p1__12197_SHARP_.target.value));
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin-left","margin-left",2015598377),"10px"], null)], null),cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(entangleway.core.params),key))], null)], null);
});
entangleway.core.controls = (function entangleway$core$controls(){
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"padding","padding",1660304693),"20px"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h3","h3",2067611163),"Parameters"], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [entangleway.core.param_slider,"Degree threshold",new cljs.core.Keyword(null,"d-thresh","d-thresh",-463380648),(1),(10),(1)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [entangleway.core.param_slider,"Spawn probability",new cljs.core.Keyword(null,"p-spawn","p-spawn",-778810202),(0),(1),0.01], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [entangleway.core.param_slider,"Rewire probability",new cljs.core.Keyword(null,"p-rewire","p-rewire",-765541550),(0),(1),0.01], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(entangleway.core.state,entangleway.core.step);
}),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"margin-top","margin-top",392161226),"10px"], null)], null),"Step Once"], null)], null);
});
entangleway.core.app = (function entangleway$core$app(){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),"Entangleway Network Automaton"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [entangleway.core.controls], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [entangleway.core.graph_view], null)], null);
});
entangleway.core.init = (function entangleway$core$init(){
reagent.dom.render.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [entangleway.core.app], null),document.getElementById("app"));

return setInterval((function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(entangleway.core.state,entangleway.core.step);
}),(1000));
});
entangleway.core.init();

//# sourceMappingURL=entangleway.core.js.map
