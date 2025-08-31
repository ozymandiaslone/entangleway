goog.provide('shadow.remote.runtime.shared');
shadow.remote.runtime.shared.init_state = (function shadow$remote$runtime$shared$init_state(client_info){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info,new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218),(0),new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),cljs.core.PersistentArrayMap.EMPTY], null);
});
shadow.remote.runtime.shared.now = (function shadow$remote$runtime$shared$now(){
return Date.now();
});
shadow.remote.runtime.shared.get_client_id = (function shadow$remote$runtime$shared$get_client_id(p__17982){
var map__17983 = p__17982;
var map__17983__$1 = cljs.core.__destructure_map(map__17983);
var runtime = map__17983__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17983__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var or__5025__auto__ = new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref));
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("runtime has no assigned runtime-id",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null));
}
});
shadow.remote.runtime.shared.relay_msg = (function shadow$remote$runtime$shared$relay_msg(runtime,msg){
var self_id_18044 = shadow.remote.runtime.shared.get_client_id(runtime);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"to","to",192099007).cljs$core$IFn$_invoke$arity$1(msg),self_id_18044)){
shadow.remote.runtime.api.relay_msg(runtime,msg);
} else {
Promise.resolve((1)).then((function (){
var G__17984 = runtime;
var G__17985 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"from","from",1815293044),self_id_18044);
return (shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2 ? shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2(G__17984,G__17985) : shadow.remote.runtime.shared.process.call(null,G__17984,G__17985));
}));
}

return msg;
});
shadow.remote.runtime.shared.reply = (function shadow$remote$runtime$shared$reply(runtime,p__17986,res){
var map__17987 = p__17986;
var map__17987__$1 = cljs.core.__destructure_map(map__17987);
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17987__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17987__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var res__$1 = (function (){var G__17988 = res;
var G__17988__$1 = (cljs.core.truth_(call_id)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17988,new cljs.core.Keyword(null,"call-id","call-id",1043012968),call_id):G__17988);
if(cljs.core.truth_(from)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__17988__$1,new cljs.core.Keyword(null,"to","to",192099007),from);
} else {
return G__17988__$1;
}
})();
return shadow.remote.runtime.api.relay_msg(runtime,res__$1);
});
shadow.remote.runtime.shared.call = (function shadow$remote$runtime$shared$call(var_args){
var G__17990 = arguments.length;
switch (G__17990) {
case 3:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3 = (function (runtime,msg,handlers){
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4(runtime,msg,handlers,(0));
}));

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4 = (function (p__17991,msg,handlers,timeout_after_ms){
var map__17992 = p__17991;
var map__17992__$1 = cljs.core.__destructure_map(map__17992);
var runtime = map__17992__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17992__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
if(cljs.core.map_QMARK_(msg)){
} else {
throw (new Error("Assert failed: (map? msg)"));
}

if(cljs.core.map_QMARK_(handlers)){
} else {
throw (new Error("Assert failed: (map? handlers)"));
}

if(cljs.core.nat_int_QMARK_(timeout_after_ms)){
} else {
throw (new Error("Assert failed: (nat-int? timeout-after-ms)"));
}

var call_id = new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,cljs.core.update,new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218),cljs.core.inc);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),call_id], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"handlers","handlers",79528781),handlers,new cljs.core.Keyword(null,"called-at","called-at",607081160),shadow.remote.runtime.shared.now(),new cljs.core.Keyword(null,"msg","msg",-1386103444),msg,new cljs.core.Keyword(null,"timeout","timeout",-318625318),timeout_after_ms], null));

return shadow.remote.runtime.api.relay_msg(runtime,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"call-id","call-id",1043012968),call_id));
}));

(shadow.remote.runtime.shared.call.cljs$lang$maxFixedArity = 4);

shadow.remote.runtime.shared.trigger_BANG_ = (function shadow$remote$runtime$shared$trigger_BANG_(var_args){
var args__5755__auto__ = [];
var len__5749__auto___18047 = arguments.length;
var i__5750__auto___18048 = (0);
while(true){
if((i__5750__auto___18048 < len__5749__auto___18047)){
args__5755__auto__.push((arguments[i__5750__auto___18048]));

var G__18049 = (i__5750__auto___18048 + (1));
i__5750__auto___18048 = G__18049;
continue;
} else {
}
break;
}

var argseq__5756__auto__ = ((((2) < args__5755__auto__.length))?(new cljs.core.IndexedSeq(args__5755__auto__.slice((2)),(0),null)):null);
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5756__auto__);
});

(shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (p__17996,ev,args){
var map__17997 = p__17996;
var map__17997__$1 = cljs.core.__destructure_map(map__17997);
var runtime = map__17997__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__17997__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var seq__17998 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__18001 = null;
var count__18002 = (0);
var i__18003 = (0);
while(true){
if((i__18003 < count__18002)){
var ext = chunk__18001.cljs$core$IIndexed$_nth$arity$2(null,i__18003);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__18050 = seq__17998;
var G__18051 = chunk__18001;
var G__18052 = count__18002;
var G__18053 = (i__18003 + (1));
seq__17998 = G__18050;
chunk__18001 = G__18051;
count__18002 = G__18052;
i__18003 = G__18053;
continue;
} else {
var G__18054 = seq__17998;
var G__18055 = chunk__18001;
var G__18056 = count__18002;
var G__18057 = (i__18003 + (1));
seq__17998 = G__18054;
chunk__18001 = G__18055;
count__18002 = G__18056;
i__18003 = G__18057;
continue;
}
} else {
var temp__5823__auto__ = cljs.core.seq(seq__17998);
if(temp__5823__auto__){
var seq__17998__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__17998__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__17998__$1);
var G__18058 = cljs.core.chunk_rest(seq__17998__$1);
var G__18059 = c__5548__auto__;
var G__18060 = cljs.core.count(c__5548__auto__);
var G__18061 = (0);
seq__17998 = G__18058;
chunk__18001 = G__18059;
count__18002 = G__18060;
i__18003 = G__18061;
continue;
} else {
var ext = cljs.core.first(seq__17998__$1);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__18066 = cljs.core.next(seq__17998__$1);
var G__18067 = null;
var G__18068 = (0);
var G__18069 = (0);
seq__17998 = G__18066;
chunk__18001 = G__18067;
count__18002 = G__18068;
i__18003 = G__18069;
continue;
} else {
var G__18071 = cljs.core.next(seq__17998__$1);
var G__18072 = null;
var G__18073 = (0);
var G__18074 = (0);
seq__17998 = G__18071;
chunk__18001 = G__18072;
count__18002 = G__18073;
i__18003 = G__18074;
continue;
}
}
} else {
return null;
}
}
break;
}
}));

(shadow.remote.runtime.shared.trigger_BANG_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(shadow.remote.runtime.shared.trigger_BANG_.cljs$lang$applyTo = (function (seq17993){
var G__17994 = cljs.core.first(seq17993);
var seq17993__$1 = cljs.core.next(seq17993);
var G__17995 = cljs.core.first(seq17993__$1);
var seq17993__$2 = cljs.core.next(seq17993__$1);
var self__5734__auto__ = this;
return self__5734__auto__.cljs$core$IFn$_invoke$arity$variadic(G__17994,G__17995,seq17993__$2);
}));

shadow.remote.runtime.shared.welcome = (function shadow$remote$runtime$shared$welcome(p__18006,p__18007){
var map__18008 = p__18006;
var map__18008__$1 = cljs.core.__destructure_map(map__18008);
var runtime = map__18008__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18008__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__18009 = p__18007;
var map__18009__$1 = cljs.core.__destructure_map(map__18009);
var msg = map__18009__$1;
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18009__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state_ref,cljs.core.assoc,new cljs.core.Keyword(null,"client-id","client-id",-464622140),client_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"welcome","welcome",-578152123),true], 0));

var map__18010 = cljs.core.deref(state_ref);
var map__18010__$1 = cljs.core.__destructure_map(map__18010);
var client_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18010__$1,new cljs.core.Keyword(null,"client-info","client-info",1958982504));
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18010__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
shadow.remote.runtime.shared.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"hello","hello",-245025397),new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info], null));

return shadow.remote.runtime.shared.trigger_BANG_(runtime,new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125));
});
shadow.remote.runtime.shared.ping = (function shadow$remote$runtime$shared$ping(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"pong","pong",-172484958)], null));
});
shadow.remote.runtime.shared.request_supported_ops = (function shadow$remote$runtime$shared$request_supported_ops(p__18011,msg){
var map__18012 = p__18011;
var map__18012__$1 = cljs.core.__destructure_map(map__18012);
var runtime = map__18012__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18012__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"supported-ops","supported-ops",337914702),new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.disj.cljs$core$IFn$_invoke$arity$variadic(cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"ops","ops",1237330063).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref)))),new cljs.core.Keyword(null,"welcome","welcome",-578152123),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),new cljs.core.Keyword(null,"tool-disconnect","tool-disconnect",189103996)], 0))], null));
});
shadow.remote.runtime.shared.unknown_relay_op = (function shadow$remote$runtime$shared$unknown_relay_op(msg){
return console.warn("unknown-relay-op",msg);
});
shadow.remote.runtime.shared.unknown_op = (function shadow$remote$runtime$shared$unknown_op(msg){
return console.warn("unknown-op",msg);
});
shadow.remote.runtime.shared.add_extension_STAR_ = (function shadow$remote$runtime$shared$add_extension_STAR_(p__18013,key,p__18014){
var map__18015 = p__18013;
var map__18015__$1 = cljs.core.__destructure_map(map__18015);
var state = map__18015__$1;
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18015__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
var map__18016 = p__18014;
var map__18016__$1 = cljs.core.__destructure_map(map__18016);
var spec = map__18016__$1;
var ops = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18016__$1,new cljs.core.Keyword(null,"ops","ops",1237330063));
var transit_write_handlers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18016__$1,new cljs.core.Keyword(null,"transit-write-handlers","transit-write-handlers",1886308716));
if(cljs.core.contains_QMARK_(extensions,key)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("extension already registered",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),key,new cljs.core.Keyword(null,"spec","spec",347520401),spec], null));
} else {
}

return cljs.core.reduce_kv((function (state__$1,op_kw,op_handler){
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op_kw], null)))){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("op already registered",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),key,new cljs.core.Keyword(null,"op","op",-1882987955),op_kw], null));
} else {
}

return cljs.core.assoc_in(state__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op_kw], null),op_handler);
}),cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),key], null),spec),ops);
});
shadow.remote.runtime.shared.add_extension = (function shadow$remote$runtime$shared$add_extension(p__18017,key,spec){
var map__18018 = p__18017;
var map__18018__$1 = cljs.core.__destructure_map(map__18018);
var runtime = map__18018__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18018__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,shadow.remote.runtime.shared.add_extension_STAR_,key,spec);

var temp__5827__auto___18093 = new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125).cljs$core$IFn$_invoke$arity$1(spec);
if((temp__5827__auto___18093 == null)){
} else {
var on_welcome_18094 = temp__5827__auto___18093;
if(cljs.core.truth_(new cljs.core.Keyword(null,"welcome","welcome",-578152123).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref)))){
(on_welcome_18094.cljs$core$IFn$_invoke$arity$0 ? on_welcome_18094.cljs$core$IFn$_invoke$arity$0() : on_welcome_18094.call(null));
} else {
}
}

return runtime;
});
shadow.remote.runtime.shared.add_defaults = (function shadow$remote$runtime$shared$add_defaults(runtime){
return shadow.remote.runtime.shared.add_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.shared","defaults","shadow.remote.runtime.shared/defaults",-1821257543),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"welcome","welcome",-578152123),(function (p1__18019_SHARP_){
return shadow.remote.runtime.shared.welcome(runtime,p1__18019_SHARP_);
}),new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),(function (p1__18020_SHARP_){
return shadow.remote.runtime.shared.unknown_relay_op(p1__18020_SHARP_);
}),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),(function (p1__18021_SHARP_){
return shadow.remote.runtime.shared.unknown_op(p1__18021_SHARP_);
}),new cljs.core.Keyword(null,"ping","ping",-1670114784),(function (p1__18022_SHARP_){
return shadow.remote.runtime.shared.ping(runtime,p1__18022_SHARP_);
}),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),(function (p1__18023_SHARP_){
return shadow.remote.runtime.shared.request_supported_ops(runtime,p1__18023_SHARP_);
})], null)], null));
});
shadow.remote.runtime.shared.del_extension_STAR_ = (function shadow$remote$runtime$shared$del_extension_STAR_(state,key){
var ext = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),key], null));
if(cljs.core.not(ext)){
return state;
} else {
return cljs.core.reduce_kv((function (state__$1,op_kw,op_handler){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(state__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063)], null),cljs.core.dissoc,op_kw);
}),cljs.core.update.cljs$core$IFn$_invoke$arity$4(state,new cljs.core.Keyword(null,"extensions","extensions",-1103629196),cljs.core.dissoc,key),new cljs.core.Keyword(null,"ops","ops",1237330063).cljs$core$IFn$_invoke$arity$1(ext));
}
});
shadow.remote.runtime.shared.del_extension = (function shadow$remote$runtime$shared$del_extension(p__18024,key){
var map__18025 = p__18024;
var map__18025__$1 = cljs.core.__destructure_map(map__18025);
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18025__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(state_ref,shadow.remote.runtime.shared.del_extension_STAR_,key);
});
shadow.remote.runtime.shared.unhandled_call_result = (function shadow$remote$runtime$shared$unhandled_call_result(call_config,msg){
return console.warn("unhandled call result",msg,call_config);
});
shadow.remote.runtime.shared.unhandled_client_not_found = (function shadow$remote$runtime$shared$unhandled_client_not_found(p__18026,msg){
var map__18027 = p__18026;
var map__18027__$1 = cljs.core.__destructure_map(map__18027);
var runtime = map__18027__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18027__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic(runtime,new cljs.core.Keyword(null,"on-client-not-found","on-client-not-found",-642452849),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([msg], 0));
});
shadow.remote.runtime.shared.reply_unknown_op = (function shadow$remote$runtime$shared$reply_unknown_op(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"msg","msg",-1386103444),msg], null));
});
shadow.remote.runtime.shared.process = (function shadow$remote$runtime$shared$process(p__18028,p__18029){
var map__18030 = p__18028;
var map__18030__$1 = cljs.core.__destructure_map(map__18030);
var runtime = map__18030__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18030__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__18031 = p__18029;
var map__18031__$1 = cljs.core.__destructure_map(map__18031);
var msg = map__18031__$1;
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18031__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18031__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
var state = cljs.core.deref(state_ref);
var op_handler = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op], null));
if(cljs.core.truth_(call_id)){
var cfg = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),call_id], null));
var call_handler = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cfg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"handlers","handlers",79528781),op], null));
if(cljs.core.truth_(call_handler)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state_ref,cljs.core.update,new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([call_id], 0));

return (call_handler.cljs$core$IFn$_invoke$arity$1 ? call_handler.cljs$core$IFn$_invoke$arity$1(msg) : call_handler.call(null,msg));
} else {
if(cljs.core.truth_(op_handler)){
return (op_handler.cljs$core$IFn$_invoke$arity$1 ? op_handler.cljs$core$IFn$_invoke$arity$1(msg) : op_handler.call(null,msg));
} else {
return shadow.remote.runtime.shared.unhandled_call_result(cfg,msg);

}
}
} else {
if(cljs.core.truth_(op_handler)){
return (op_handler.cljs$core$IFn$_invoke$arity$1 ? op_handler.cljs$core$IFn$_invoke$arity$1(msg) : op_handler.call(null,msg));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-not-found","client-not-found",-1754042614),op)){
return shadow.remote.runtime.shared.unhandled_client_not_found(runtime,msg);
} else {
return shadow.remote.runtime.shared.reply_unknown_op(runtime,msg);

}
}
}
});
shadow.remote.runtime.shared.run_on_idle = (function shadow$remote$runtime$shared$run_on_idle(state_ref){
var seq__18032 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__18034 = null;
var count__18035 = (0);
var i__18036 = (0);
while(true){
if((i__18036 < count__18035)){
var map__18041 = chunk__18034.cljs$core$IIndexed$_nth$arity$2(null,i__18036);
var map__18041__$1 = cljs.core.__destructure_map(map__18041);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18041__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__18098 = seq__18032;
var G__18099 = chunk__18034;
var G__18100 = count__18035;
var G__18101 = (i__18036 + (1));
seq__18032 = G__18098;
chunk__18034 = G__18099;
count__18035 = G__18100;
i__18036 = G__18101;
continue;
} else {
var G__18102 = seq__18032;
var G__18103 = chunk__18034;
var G__18104 = count__18035;
var G__18105 = (i__18036 + (1));
seq__18032 = G__18102;
chunk__18034 = G__18103;
count__18035 = G__18104;
i__18036 = G__18105;
continue;
}
} else {
var temp__5823__auto__ = cljs.core.seq(seq__18032);
if(temp__5823__auto__){
var seq__18032__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__18032__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__18032__$1);
var G__18106 = cljs.core.chunk_rest(seq__18032__$1);
var G__18107 = c__5548__auto__;
var G__18108 = cljs.core.count(c__5548__auto__);
var G__18109 = (0);
seq__18032 = G__18106;
chunk__18034 = G__18107;
count__18035 = G__18108;
i__18036 = G__18109;
continue;
} else {
var map__18042 = cljs.core.first(seq__18032__$1);
var map__18042__$1 = cljs.core.__destructure_map(map__18042);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__18042__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__18110 = cljs.core.next(seq__18032__$1);
var G__18111 = null;
var G__18112 = (0);
var G__18113 = (0);
seq__18032 = G__18110;
chunk__18034 = G__18111;
count__18035 = G__18112;
i__18036 = G__18113;
continue;
} else {
var G__18114 = cljs.core.next(seq__18032__$1);
var G__18115 = null;
var G__18116 = (0);
var G__18117 = (0);
seq__18032 = G__18114;
chunk__18034 = G__18115;
count__18035 = G__18116;
i__18036 = G__18117;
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

//# sourceMappingURL=shadow.remote.runtime.shared.js.map
