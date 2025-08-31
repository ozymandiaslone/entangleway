goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5755__auto__ = [];
var len__5749__auto___21503 = arguments.length;
var i__5750__auto___21504 = (0);
while(true){
if((i__5750__auto___21504 < len__5749__auto___21503)){
args__5755__auto__.push((arguments[i__5750__auto___21504]));

var G__21505 = (i__5750__auto___21504 + (1));
i__5750__auto___21504 = G__21505;
continue;
} else {
}
break;
}

var argseq__5756__auto__ = ((((1) < args__5755__auto__.length))?(new cljs.core.IndexedSeq(args__5755__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5756__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq21070){
var G__21071 = cljs.core.first(seq21070);
var seq21070__$1 = cljs.core.next(seq21070);
var self__5734__auto__ = this;
return self__5734__auto__.cljs$core$IFn$_invoke$arity$variadic(G__21071,seq21070__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__21078 = cljs.core.seq(sources);
var chunk__21079 = null;
var count__21080 = (0);
var i__21081 = (0);
while(true){
if((i__21081 < count__21080)){
var map__21086 = chunk__21079.cljs$core$IIndexed$_nth$arity$2(null,i__21081);
var map__21086__$1 = cljs.core.__destructure_map(map__21086);
var src = map__21086__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21086__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21086__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21086__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21086__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e21087){var e_21506 = e21087;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_21506);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_21506.message)].join('')));
}

var G__21507 = seq__21078;
var G__21508 = chunk__21079;
var G__21509 = count__21080;
var G__21510 = (i__21081 + (1));
seq__21078 = G__21507;
chunk__21079 = G__21508;
count__21080 = G__21509;
i__21081 = G__21510;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__21078);
if(temp__5823__auto__){
var seq__21078__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21078__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__21078__$1);
var G__21513 = cljs.core.chunk_rest(seq__21078__$1);
var G__21514 = c__5548__auto__;
var G__21515 = cljs.core.count(c__5548__auto__);
var G__21516 = (0);
seq__21078 = G__21513;
chunk__21079 = G__21514;
count__21080 = G__21515;
i__21081 = G__21516;
continue;
} else {
var map__21091 = cljs.core.first(seq__21078__$1);
var map__21091__$1 = cljs.core.__destructure_map(map__21091);
var src = map__21091__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21091__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21091__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21091__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21091__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e21095){var e_21517 = e21095;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_21517);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_21517.message)].join('')));
}

var G__21518 = cljs.core.next(seq__21078__$1);
var G__21519 = null;
var G__21520 = (0);
var G__21521 = (0);
seq__21078 = G__21518;
chunk__21079 = G__21519;
count__21080 = G__21520;
i__21081 = G__21521;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (next){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (next.cljs$core$IFn$_invoke$arity$0 ? next.cljs$core$IFn$_invoke$arity$0() : next.call(null));
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__21099 = cljs.core.seq(js_requires);
var chunk__21100 = null;
var count__21101 = (0);
var i__21102 = (0);
while(true){
if((i__21102 < count__21101)){
var js_ns = chunk__21100.cljs$core$IIndexed$_nth$arity$2(null,i__21102);
var require_str_21522 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_21522);


var G__21523 = seq__21099;
var G__21524 = chunk__21100;
var G__21525 = count__21101;
var G__21526 = (i__21102 + (1));
seq__21099 = G__21523;
chunk__21100 = G__21524;
count__21101 = G__21525;
i__21102 = G__21526;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__21099);
if(temp__5823__auto__){
var seq__21099__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21099__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__21099__$1);
var G__21531 = cljs.core.chunk_rest(seq__21099__$1);
var G__21532 = c__5548__auto__;
var G__21533 = cljs.core.count(c__5548__auto__);
var G__21534 = (0);
seq__21099 = G__21531;
chunk__21100 = G__21532;
count__21101 = G__21533;
i__21102 = G__21534;
continue;
} else {
var js_ns = cljs.core.first(seq__21099__$1);
var require_str_21535 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_21535);


var G__21536 = cljs.core.next(seq__21099__$1);
var G__21537 = null;
var G__21538 = (0);
var G__21539 = (0);
seq__21099 = G__21536;
chunk__21100 = G__21537;
count__21101 = G__21538;
i__21102 = G__21539;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__21104){
var map__21105 = p__21104;
var map__21105__$1 = cljs.core.__destructure_map(map__21105);
var msg = map__21105__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21105__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21105__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5503__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__21106(s__21107){
return (new cljs.core.LazySeq(null,(function (){
var s__21107__$1 = s__21107;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__21107__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var map__21112 = cljs.core.first(xs__6383__auto__);
var map__21112__$1 = cljs.core.__destructure_map(map__21112);
var src = map__21112__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21112__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21112__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5499__auto__ = ((function (s__21107__$1,map__21112,map__21112__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__21105,map__21105__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__21106_$_iter__21108(s__21109){
return (new cljs.core.LazySeq(null,((function (s__21107__$1,map__21112,map__21112__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__21105,map__21105__$1,msg,info,reload_info){
return (function (){
var s__21109__$1 = s__21109;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__21109__$1);
if(temp__5823__auto____$1){
var s__21109__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__21109__$2)){
var c__5501__auto__ = cljs.core.chunk_first(s__21109__$2);
var size__5502__auto__ = cljs.core.count(c__5501__auto__);
var b__21111 = cljs.core.chunk_buffer(size__5502__auto__);
if((function (){var i__21110 = (0);
while(true){
if((i__21110 < size__5502__auto__)){
var warning = cljs.core._nth(c__5501__auto__,i__21110);
cljs.core.chunk_append(b__21111,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__21540 = (i__21110 + (1));
i__21110 = G__21540;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__21111),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__21106_$_iter__21108(cljs.core.chunk_rest(s__21109__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__21111),null);
}
} else {
var warning = cljs.core.first(s__21109__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__21106_$_iter__21108(cljs.core.rest(s__21109__$2)));
}
} else {
return null;
}
break;
}
});})(s__21107__$1,map__21112,map__21112__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__21105,map__21105__$1,msg,info,reload_info))
,null,null));
});})(s__21107__$1,map__21112,map__21112__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__21105,map__21105__$1,msg,info,reload_info))
;
var fs__5500__auto__ = cljs.core.seq(iterys__5499__auto__(warnings));
if(fs__5500__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5500__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__21106(cljs.core.rest(s__21107__$1)));
} else {
var G__21541 = cljs.core.rest(s__21107__$1);
s__21107__$1 = G__21541;
continue;
}
} else {
var G__21542 = cljs.core.rest(s__21107__$1);
s__21107__$1 = G__21542;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5503__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__21113_21543 = cljs.core.seq(warnings);
var chunk__21114_21544 = null;
var count__21115_21545 = (0);
var i__21116_21546 = (0);
while(true){
if((i__21116_21546 < count__21115_21545)){
var map__21119_21547 = chunk__21114_21544.cljs$core$IIndexed$_nth$arity$2(null,i__21116_21546);
var map__21119_21548__$1 = cljs.core.__destructure_map(map__21119_21547);
var w_21549 = map__21119_21548__$1;
var msg_21550__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21119_21548__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_21551 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21119_21548__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_21552 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21119_21548__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_21553 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21119_21548__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_21553)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_21551),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_21552),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_21550__$1)].join(''));


var G__21558 = seq__21113_21543;
var G__21559 = chunk__21114_21544;
var G__21560 = count__21115_21545;
var G__21561 = (i__21116_21546 + (1));
seq__21113_21543 = G__21558;
chunk__21114_21544 = G__21559;
count__21115_21545 = G__21560;
i__21116_21546 = G__21561;
continue;
} else {
var temp__5823__auto___21562 = cljs.core.seq(seq__21113_21543);
if(temp__5823__auto___21562){
var seq__21113_21563__$1 = temp__5823__auto___21562;
if(cljs.core.chunked_seq_QMARK_(seq__21113_21563__$1)){
var c__5548__auto___21564 = cljs.core.chunk_first(seq__21113_21563__$1);
var G__21565 = cljs.core.chunk_rest(seq__21113_21563__$1);
var G__21566 = c__5548__auto___21564;
var G__21567 = cljs.core.count(c__5548__auto___21564);
var G__21568 = (0);
seq__21113_21543 = G__21565;
chunk__21114_21544 = G__21566;
count__21115_21545 = G__21567;
i__21116_21546 = G__21568;
continue;
} else {
var map__21120_21569 = cljs.core.first(seq__21113_21563__$1);
var map__21120_21570__$1 = cljs.core.__destructure_map(map__21120_21569);
var w_21571 = map__21120_21570__$1;
var msg_21572__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21120_21570__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_21573 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21120_21570__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_21574 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21120_21570__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_21575 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21120_21570__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_21575)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_21573),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_21574),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_21572__$1)].join(''));


var G__21576 = cljs.core.next(seq__21113_21563__$1);
var G__21577 = null;
var G__21578 = (0);
var G__21579 = (0);
seq__21113_21543 = G__21576;
chunk__21114_21544 = G__21577;
count__21115_21545 = G__21578;
i__21116_21546 = G__21579;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__21103_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__21103_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5023__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5023__auto__){
var and__5023__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5023__auto____$1){
return cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__21127 = node_uri;
G__21127.setQuery(null);

G__21127.setPath(new$);

return G__21127;
})());
} else {
return and__5023__auto____$1;
}
} else {
return and__5023__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__21128){
var map__21129 = p__21128;
var map__21129__$1 = cljs.core.__destructure_map(map__21129);
var msg = map__21129__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21129__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21129__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__21130 = cljs.core.seq(updates);
var chunk__21132 = null;
var count__21133 = (0);
var i__21134 = (0);
while(true){
if((i__21134 < count__21133)){
var path = chunk__21132.cljs$core$IIndexed$_nth$arity$2(null,i__21134);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__21322_21580 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__21326_21581 = null;
var count__21327_21582 = (0);
var i__21328_21583 = (0);
while(true){
if((i__21328_21583 < count__21327_21582)){
var node_21584 = chunk__21326_21581.cljs$core$IIndexed$_nth$arity$2(null,i__21328_21583);
if(cljs.core.not(node_21584.shadow$old)){
var path_match_21585 = shadow.cljs.devtools.client.browser.match_paths(node_21584.getAttribute("href"),path);
if(cljs.core.truth_(path_match_21585)){
var new_link_21586 = (function (){var G__21370 = node_21584.cloneNode(true);
G__21370.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_21585),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__21370;
})();
(node_21584.shadow$old = true);

(new_link_21586.onload = ((function (seq__21322_21580,chunk__21326_21581,count__21327_21582,i__21328_21583,seq__21130,chunk__21132,count__21133,i__21134,new_link_21586,path_match_21585,node_21584,path,map__21129,map__21129__$1,msg,updates,reload_info){
return (function (e){
var seq__21373_21587 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__21375_21588 = null;
var count__21376_21589 = (0);
var i__21377_21590 = (0);
while(true){
if((i__21377_21590 < count__21376_21589)){
var map__21381_21592 = chunk__21375_21588.cljs$core$IIndexed$_nth$arity$2(null,i__21377_21590);
var map__21381_21593__$1 = cljs.core.__destructure_map(map__21381_21592);
var task_21594 = map__21381_21593__$1;
var fn_str_21595 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21381_21593__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21596 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21381_21593__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21597 = goog.getObjectByName(fn_str_21595,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21596)].join(''));

(fn_obj_21597.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21597.cljs$core$IFn$_invoke$arity$2(path,new_link_21586) : fn_obj_21597.call(null,path,new_link_21586));


var G__21598 = seq__21373_21587;
var G__21599 = chunk__21375_21588;
var G__21600 = count__21376_21589;
var G__21601 = (i__21377_21590 + (1));
seq__21373_21587 = G__21598;
chunk__21375_21588 = G__21599;
count__21376_21589 = G__21600;
i__21377_21590 = G__21601;
continue;
} else {
var temp__5823__auto___21602 = cljs.core.seq(seq__21373_21587);
if(temp__5823__auto___21602){
var seq__21373_21603__$1 = temp__5823__auto___21602;
if(cljs.core.chunked_seq_QMARK_(seq__21373_21603__$1)){
var c__5548__auto___21604 = cljs.core.chunk_first(seq__21373_21603__$1);
var G__21605 = cljs.core.chunk_rest(seq__21373_21603__$1);
var G__21606 = c__5548__auto___21604;
var G__21607 = cljs.core.count(c__5548__auto___21604);
var G__21608 = (0);
seq__21373_21587 = G__21605;
chunk__21375_21588 = G__21606;
count__21376_21589 = G__21607;
i__21377_21590 = G__21608;
continue;
} else {
var map__21382_21609 = cljs.core.first(seq__21373_21603__$1);
var map__21382_21610__$1 = cljs.core.__destructure_map(map__21382_21609);
var task_21611 = map__21382_21610__$1;
var fn_str_21612 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21382_21610__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21613 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21382_21610__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21614 = goog.getObjectByName(fn_str_21612,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21613)].join(''));

(fn_obj_21614.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21614.cljs$core$IFn$_invoke$arity$2(path,new_link_21586) : fn_obj_21614.call(null,path,new_link_21586));


var G__21615 = cljs.core.next(seq__21373_21603__$1);
var G__21616 = null;
var G__21617 = (0);
var G__21618 = (0);
seq__21373_21587 = G__21615;
chunk__21375_21588 = G__21616;
count__21376_21589 = G__21617;
i__21377_21590 = G__21618;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_21584);
});})(seq__21322_21580,chunk__21326_21581,count__21327_21582,i__21328_21583,seq__21130,chunk__21132,count__21133,i__21134,new_link_21586,path_match_21585,node_21584,path,map__21129,map__21129__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_21585], 0));

goog.dom.insertSiblingAfter(new_link_21586,node_21584);


var G__21619 = seq__21322_21580;
var G__21620 = chunk__21326_21581;
var G__21621 = count__21327_21582;
var G__21622 = (i__21328_21583 + (1));
seq__21322_21580 = G__21619;
chunk__21326_21581 = G__21620;
count__21327_21582 = G__21621;
i__21328_21583 = G__21622;
continue;
} else {
var G__21623 = seq__21322_21580;
var G__21624 = chunk__21326_21581;
var G__21625 = count__21327_21582;
var G__21626 = (i__21328_21583 + (1));
seq__21322_21580 = G__21623;
chunk__21326_21581 = G__21624;
count__21327_21582 = G__21625;
i__21328_21583 = G__21626;
continue;
}
} else {
var G__21627 = seq__21322_21580;
var G__21628 = chunk__21326_21581;
var G__21629 = count__21327_21582;
var G__21630 = (i__21328_21583 + (1));
seq__21322_21580 = G__21627;
chunk__21326_21581 = G__21628;
count__21327_21582 = G__21629;
i__21328_21583 = G__21630;
continue;
}
} else {
var temp__5823__auto___21631 = cljs.core.seq(seq__21322_21580);
if(temp__5823__auto___21631){
var seq__21322_21633__$1 = temp__5823__auto___21631;
if(cljs.core.chunked_seq_QMARK_(seq__21322_21633__$1)){
var c__5548__auto___21635 = cljs.core.chunk_first(seq__21322_21633__$1);
var G__21636 = cljs.core.chunk_rest(seq__21322_21633__$1);
var G__21637 = c__5548__auto___21635;
var G__21638 = cljs.core.count(c__5548__auto___21635);
var G__21639 = (0);
seq__21322_21580 = G__21636;
chunk__21326_21581 = G__21637;
count__21327_21582 = G__21638;
i__21328_21583 = G__21639;
continue;
} else {
var node_21640 = cljs.core.first(seq__21322_21633__$1);
if(cljs.core.not(node_21640.shadow$old)){
var path_match_21641 = shadow.cljs.devtools.client.browser.match_paths(node_21640.getAttribute("href"),path);
if(cljs.core.truth_(path_match_21641)){
var new_link_21642 = (function (){var G__21386 = node_21640.cloneNode(true);
G__21386.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_21641),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__21386;
})();
(node_21640.shadow$old = true);

(new_link_21642.onload = ((function (seq__21322_21580,chunk__21326_21581,count__21327_21582,i__21328_21583,seq__21130,chunk__21132,count__21133,i__21134,new_link_21642,path_match_21641,node_21640,seq__21322_21633__$1,temp__5823__auto___21631,path,map__21129,map__21129__$1,msg,updates,reload_info){
return (function (e){
var seq__21388_21643 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__21390_21644 = null;
var count__21391_21645 = (0);
var i__21392_21646 = (0);
while(true){
if((i__21392_21646 < count__21391_21645)){
var map__21398_21647 = chunk__21390_21644.cljs$core$IIndexed$_nth$arity$2(null,i__21392_21646);
var map__21398_21648__$1 = cljs.core.__destructure_map(map__21398_21647);
var task_21649 = map__21398_21648__$1;
var fn_str_21650 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21398_21648__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21651 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21398_21648__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21652 = goog.getObjectByName(fn_str_21650,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21651)].join(''));

(fn_obj_21652.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21652.cljs$core$IFn$_invoke$arity$2(path,new_link_21642) : fn_obj_21652.call(null,path,new_link_21642));


var G__21653 = seq__21388_21643;
var G__21654 = chunk__21390_21644;
var G__21655 = count__21391_21645;
var G__21656 = (i__21392_21646 + (1));
seq__21388_21643 = G__21653;
chunk__21390_21644 = G__21654;
count__21391_21645 = G__21655;
i__21392_21646 = G__21656;
continue;
} else {
var temp__5823__auto___21657__$1 = cljs.core.seq(seq__21388_21643);
if(temp__5823__auto___21657__$1){
var seq__21388_21658__$1 = temp__5823__auto___21657__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21388_21658__$1)){
var c__5548__auto___21659 = cljs.core.chunk_first(seq__21388_21658__$1);
var G__21660 = cljs.core.chunk_rest(seq__21388_21658__$1);
var G__21661 = c__5548__auto___21659;
var G__21662 = cljs.core.count(c__5548__auto___21659);
var G__21663 = (0);
seq__21388_21643 = G__21660;
chunk__21390_21644 = G__21661;
count__21391_21645 = G__21662;
i__21392_21646 = G__21663;
continue;
} else {
var map__21399_21664 = cljs.core.first(seq__21388_21658__$1);
var map__21399_21665__$1 = cljs.core.__destructure_map(map__21399_21664);
var task_21666 = map__21399_21665__$1;
var fn_str_21667 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21399_21665__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21668 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21399_21665__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21669 = goog.getObjectByName(fn_str_21667,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21668)].join(''));

(fn_obj_21669.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21669.cljs$core$IFn$_invoke$arity$2(path,new_link_21642) : fn_obj_21669.call(null,path,new_link_21642));


var G__21670 = cljs.core.next(seq__21388_21658__$1);
var G__21671 = null;
var G__21672 = (0);
var G__21673 = (0);
seq__21388_21643 = G__21670;
chunk__21390_21644 = G__21671;
count__21391_21645 = G__21672;
i__21392_21646 = G__21673;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_21640);
});})(seq__21322_21580,chunk__21326_21581,count__21327_21582,i__21328_21583,seq__21130,chunk__21132,count__21133,i__21134,new_link_21642,path_match_21641,node_21640,seq__21322_21633__$1,temp__5823__auto___21631,path,map__21129,map__21129__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_21641], 0));

goog.dom.insertSiblingAfter(new_link_21642,node_21640);


var G__21674 = cljs.core.next(seq__21322_21633__$1);
var G__21675 = null;
var G__21676 = (0);
var G__21677 = (0);
seq__21322_21580 = G__21674;
chunk__21326_21581 = G__21675;
count__21327_21582 = G__21676;
i__21328_21583 = G__21677;
continue;
} else {
var G__21678 = cljs.core.next(seq__21322_21633__$1);
var G__21679 = null;
var G__21680 = (0);
var G__21681 = (0);
seq__21322_21580 = G__21678;
chunk__21326_21581 = G__21679;
count__21327_21582 = G__21680;
i__21328_21583 = G__21681;
continue;
}
} else {
var G__21682 = cljs.core.next(seq__21322_21633__$1);
var G__21683 = null;
var G__21684 = (0);
var G__21685 = (0);
seq__21322_21580 = G__21682;
chunk__21326_21581 = G__21683;
count__21327_21582 = G__21684;
i__21328_21583 = G__21685;
continue;
}
}
} else {
}
}
break;
}


var G__21686 = seq__21130;
var G__21687 = chunk__21132;
var G__21688 = count__21133;
var G__21689 = (i__21134 + (1));
seq__21130 = G__21686;
chunk__21132 = G__21687;
count__21133 = G__21688;
i__21134 = G__21689;
continue;
} else {
var G__21690 = seq__21130;
var G__21691 = chunk__21132;
var G__21692 = count__21133;
var G__21693 = (i__21134 + (1));
seq__21130 = G__21690;
chunk__21132 = G__21691;
count__21133 = G__21692;
i__21134 = G__21693;
continue;
}
} else {
var temp__5823__auto__ = cljs.core.seq(seq__21130);
if(temp__5823__auto__){
var seq__21130__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__21130__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__21130__$1);
var G__21694 = cljs.core.chunk_rest(seq__21130__$1);
var G__21695 = c__5548__auto__;
var G__21696 = cljs.core.count(c__5548__auto__);
var G__21697 = (0);
seq__21130 = G__21694;
chunk__21132 = G__21695;
count__21133 = G__21696;
i__21134 = G__21697;
continue;
} else {
var path = cljs.core.first(seq__21130__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__21400_21698 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__21404_21699 = null;
var count__21405_21700 = (0);
var i__21406_21701 = (0);
while(true){
if((i__21406_21701 < count__21405_21700)){
var node_21702 = chunk__21404_21699.cljs$core$IIndexed$_nth$arity$2(null,i__21406_21701);
if(cljs.core.not(node_21702.shadow$old)){
var path_match_21703 = shadow.cljs.devtools.client.browser.match_paths(node_21702.getAttribute("href"),path);
if(cljs.core.truth_(path_match_21703)){
var new_link_21704 = (function (){var G__21441 = node_21702.cloneNode(true);
G__21441.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_21703),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__21441;
})();
(node_21702.shadow$old = true);

(new_link_21704.onload = ((function (seq__21400_21698,chunk__21404_21699,count__21405_21700,i__21406_21701,seq__21130,chunk__21132,count__21133,i__21134,new_link_21704,path_match_21703,node_21702,path,seq__21130__$1,temp__5823__auto__,map__21129,map__21129__$1,msg,updates,reload_info){
return (function (e){
var seq__21442_21705 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__21444_21706 = null;
var count__21445_21707 = (0);
var i__21446_21708 = (0);
while(true){
if((i__21446_21708 < count__21445_21707)){
var map__21453_21709 = chunk__21444_21706.cljs$core$IIndexed$_nth$arity$2(null,i__21446_21708);
var map__21453_21710__$1 = cljs.core.__destructure_map(map__21453_21709);
var task_21711 = map__21453_21710__$1;
var fn_str_21712 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21453_21710__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21713 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21453_21710__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21718 = goog.getObjectByName(fn_str_21712,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21713)].join(''));

(fn_obj_21718.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21718.cljs$core$IFn$_invoke$arity$2(path,new_link_21704) : fn_obj_21718.call(null,path,new_link_21704));


var G__21719 = seq__21442_21705;
var G__21720 = chunk__21444_21706;
var G__21721 = count__21445_21707;
var G__21722 = (i__21446_21708 + (1));
seq__21442_21705 = G__21719;
chunk__21444_21706 = G__21720;
count__21445_21707 = G__21721;
i__21446_21708 = G__21722;
continue;
} else {
var temp__5823__auto___21723__$1 = cljs.core.seq(seq__21442_21705);
if(temp__5823__auto___21723__$1){
var seq__21442_21724__$1 = temp__5823__auto___21723__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21442_21724__$1)){
var c__5548__auto___21725 = cljs.core.chunk_first(seq__21442_21724__$1);
var G__21726 = cljs.core.chunk_rest(seq__21442_21724__$1);
var G__21727 = c__5548__auto___21725;
var G__21728 = cljs.core.count(c__5548__auto___21725);
var G__21729 = (0);
seq__21442_21705 = G__21726;
chunk__21444_21706 = G__21727;
count__21445_21707 = G__21728;
i__21446_21708 = G__21729;
continue;
} else {
var map__21456_21730 = cljs.core.first(seq__21442_21724__$1);
var map__21456_21731__$1 = cljs.core.__destructure_map(map__21456_21730);
var task_21732 = map__21456_21731__$1;
var fn_str_21733 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21456_21731__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21734 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21456_21731__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21735 = goog.getObjectByName(fn_str_21733,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21734)].join(''));

(fn_obj_21735.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21735.cljs$core$IFn$_invoke$arity$2(path,new_link_21704) : fn_obj_21735.call(null,path,new_link_21704));


var G__21736 = cljs.core.next(seq__21442_21724__$1);
var G__21737 = null;
var G__21738 = (0);
var G__21739 = (0);
seq__21442_21705 = G__21736;
chunk__21444_21706 = G__21737;
count__21445_21707 = G__21738;
i__21446_21708 = G__21739;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_21702);
});})(seq__21400_21698,chunk__21404_21699,count__21405_21700,i__21406_21701,seq__21130,chunk__21132,count__21133,i__21134,new_link_21704,path_match_21703,node_21702,path,seq__21130__$1,temp__5823__auto__,map__21129,map__21129__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_21703], 0));

goog.dom.insertSiblingAfter(new_link_21704,node_21702);


var G__21740 = seq__21400_21698;
var G__21741 = chunk__21404_21699;
var G__21742 = count__21405_21700;
var G__21743 = (i__21406_21701 + (1));
seq__21400_21698 = G__21740;
chunk__21404_21699 = G__21741;
count__21405_21700 = G__21742;
i__21406_21701 = G__21743;
continue;
} else {
var G__21744 = seq__21400_21698;
var G__21745 = chunk__21404_21699;
var G__21746 = count__21405_21700;
var G__21747 = (i__21406_21701 + (1));
seq__21400_21698 = G__21744;
chunk__21404_21699 = G__21745;
count__21405_21700 = G__21746;
i__21406_21701 = G__21747;
continue;
}
} else {
var G__21748 = seq__21400_21698;
var G__21749 = chunk__21404_21699;
var G__21750 = count__21405_21700;
var G__21751 = (i__21406_21701 + (1));
seq__21400_21698 = G__21748;
chunk__21404_21699 = G__21749;
count__21405_21700 = G__21750;
i__21406_21701 = G__21751;
continue;
}
} else {
var temp__5823__auto___21752__$1 = cljs.core.seq(seq__21400_21698);
if(temp__5823__auto___21752__$1){
var seq__21400_21753__$1 = temp__5823__auto___21752__$1;
if(cljs.core.chunked_seq_QMARK_(seq__21400_21753__$1)){
var c__5548__auto___21754 = cljs.core.chunk_first(seq__21400_21753__$1);
var G__21755 = cljs.core.chunk_rest(seq__21400_21753__$1);
var G__21756 = c__5548__auto___21754;
var G__21757 = cljs.core.count(c__5548__auto___21754);
var G__21758 = (0);
seq__21400_21698 = G__21755;
chunk__21404_21699 = G__21756;
count__21405_21700 = G__21757;
i__21406_21701 = G__21758;
continue;
} else {
var node_21759 = cljs.core.first(seq__21400_21753__$1);
if(cljs.core.not(node_21759.shadow$old)){
var path_match_21760 = shadow.cljs.devtools.client.browser.match_paths(node_21759.getAttribute("href"),path);
if(cljs.core.truth_(path_match_21760)){
var new_link_21761 = (function (){var G__21459 = node_21759.cloneNode(true);
G__21459.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_21760),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__21459;
})();
(node_21759.shadow$old = true);

(new_link_21761.onload = ((function (seq__21400_21698,chunk__21404_21699,count__21405_21700,i__21406_21701,seq__21130,chunk__21132,count__21133,i__21134,new_link_21761,path_match_21760,node_21759,seq__21400_21753__$1,temp__5823__auto___21752__$1,path,seq__21130__$1,temp__5823__auto__,map__21129,map__21129__$1,msg,updates,reload_info){
return (function (e){
var seq__21460_21762 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__21462_21763 = null;
var count__21463_21764 = (0);
var i__21464_21765 = (0);
while(true){
if((i__21464_21765 < count__21463_21764)){
var map__21468_21766 = chunk__21462_21763.cljs$core$IIndexed$_nth$arity$2(null,i__21464_21765);
var map__21468_21767__$1 = cljs.core.__destructure_map(map__21468_21766);
var task_21768 = map__21468_21767__$1;
var fn_str_21769 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21468_21767__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21770 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21468_21767__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21771 = goog.getObjectByName(fn_str_21769,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21770)].join(''));

(fn_obj_21771.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21771.cljs$core$IFn$_invoke$arity$2(path,new_link_21761) : fn_obj_21771.call(null,path,new_link_21761));


var G__21772 = seq__21460_21762;
var G__21773 = chunk__21462_21763;
var G__21774 = count__21463_21764;
var G__21775 = (i__21464_21765 + (1));
seq__21460_21762 = G__21772;
chunk__21462_21763 = G__21773;
count__21463_21764 = G__21774;
i__21464_21765 = G__21775;
continue;
} else {
var temp__5823__auto___21776__$2 = cljs.core.seq(seq__21460_21762);
if(temp__5823__auto___21776__$2){
var seq__21460_21777__$1 = temp__5823__auto___21776__$2;
if(cljs.core.chunked_seq_QMARK_(seq__21460_21777__$1)){
var c__5548__auto___21778 = cljs.core.chunk_first(seq__21460_21777__$1);
var G__21779 = cljs.core.chunk_rest(seq__21460_21777__$1);
var G__21780 = c__5548__auto___21778;
var G__21781 = cljs.core.count(c__5548__auto___21778);
var G__21782 = (0);
seq__21460_21762 = G__21779;
chunk__21462_21763 = G__21780;
count__21463_21764 = G__21781;
i__21464_21765 = G__21782;
continue;
} else {
var map__21471_21783 = cljs.core.first(seq__21460_21777__$1);
var map__21471_21784__$1 = cljs.core.__destructure_map(map__21471_21783);
var task_21785 = map__21471_21784__$1;
var fn_str_21786 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21471_21784__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_21787 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21471_21784__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_21788 = goog.getObjectByName(fn_str_21786,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_21787)].join(''));

(fn_obj_21788.cljs$core$IFn$_invoke$arity$2 ? fn_obj_21788.cljs$core$IFn$_invoke$arity$2(path,new_link_21761) : fn_obj_21788.call(null,path,new_link_21761));


var G__21790 = cljs.core.next(seq__21460_21777__$1);
var G__21791 = null;
var G__21792 = (0);
var G__21793 = (0);
seq__21460_21762 = G__21790;
chunk__21462_21763 = G__21791;
count__21463_21764 = G__21792;
i__21464_21765 = G__21793;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_21759);
});})(seq__21400_21698,chunk__21404_21699,count__21405_21700,i__21406_21701,seq__21130,chunk__21132,count__21133,i__21134,new_link_21761,path_match_21760,node_21759,seq__21400_21753__$1,temp__5823__auto___21752__$1,path,seq__21130__$1,temp__5823__auto__,map__21129,map__21129__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_21760], 0));

goog.dom.insertSiblingAfter(new_link_21761,node_21759);


var G__21794 = cljs.core.next(seq__21400_21753__$1);
var G__21795 = null;
var G__21796 = (0);
var G__21797 = (0);
seq__21400_21698 = G__21794;
chunk__21404_21699 = G__21795;
count__21405_21700 = G__21796;
i__21406_21701 = G__21797;
continue;
} else {
var G__21798 = cljs.core.next(seq__21400_21753__$1);
var G__21799 = null;
var G__21800 = (0);
var G__21801 = (0);
seq__21400_21698 = G__21798;
chunk__21404_21699 = G__21799;
count__21405_21700 = G__21800;
i__21406_21701 = G__21801;
continue;
}
} else {
var G__21802 = cljs.core.next(seq__21400_21753__$1);
var G__21803 = null;
var G__21804 = (0);
var G__21805 = (0);
seq__21400_21698 = G__21802;
chunk__21404_21699 = G__21803;
count__21405_21700 = G__21804;
i__21406_21701 = G__21805;
continue;
}
}
} else {
}
}
break;
}


var G__21806 = cljs.core.next(seq__21130__$1);
var G__21807 = null;
var G__21808 = (0);
var G__21809 = (0);
seq__21130 = G__21806;
chunk__21132 = G__21807;
count__21133 = G__21808;
i__21134 = G__21809;
continue;
} else {
var G__21810 = cljs.core.next(seq__21130__$1);
var G__21811 = null;
var G__21812 = (0);
var G__21813 = (0);
seq__21130 = G__21810;
chunk__21132 = G__21811;
count__21133 = G__21812;
i__21134 = G__21813;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$4 = (function (this$,code,success,fail){
var this$__$1 = this;
try{var G__21480 = shadow.cljs.devtools.client.browser.global_eval(code);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__21480) : success.call(null,G__21480));
}catch (e21479){var e = e21479;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$5 = (function (this$,ns,p__21481,success,fail){
var map__21482 = p__21481;
var map__21482__$1 = cljs.core.__destructure_map(map__21482);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21482__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
try{var G__21485 = shadow.cljs.devtools.client.browser.global_eval(js);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__21485) : success.call(null,G__21485));
}catch (e21483){var e = e21483;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__21486,done,error){
var map__21487 = p__21486;
var map__21487__$1 = cljs.core.__destructure_map(map__21487);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21487__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__21488,done,error){
var map__21489 = p__21488;
var map__21489__$1 = cljs.core.__destructure_map(map__21489);
var msg = map__21489__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21489__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21489__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21489__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__21490){
var map__21491 = p__21490;
var map__21491__$1 = cljs.core.__destructure_map(map__21491);
var src = map__21491__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21491__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5023__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5023__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5023__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__21493 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__21493) : done.call(null,G__21493));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__21494){
var map__21495 = p__21494;
var map__21495__$1 = cljs.core.__destructure_map(map__21495);
var msg__$1 = map__21495__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21495__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null,sources_to_load));
}catch (e21496){var ex = e21496;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null,ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__21497){
var map__21498 = p__21497;
var map__21498__$1 = cljs.core.__destructure_map(map__21498);
var env = map__21498__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21498__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__21499){
var map__21500 = p__21499;
var map__21500__$1 = cljs.core.__destructure_map(map__21500);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21500__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21500__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__21501){
var map__21502 = p__21501;
var map__21502__$1 = cljs.core.__destructure_map(map__21502);
var svc = map__21502__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21502__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
