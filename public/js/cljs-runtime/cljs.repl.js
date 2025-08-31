goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__19836){
var map__19838 = p__19836;
var map__19838__$1 = cljs.core.__destructure_map(map__19838);
var m = map__19838__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19838__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19838__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5025__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return [(function (){var temp__5823__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__19841_20097 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__19842_20098 = null;
var count__19843_20099 = (0);
var i__19844_20100 = (0);
while(true){
if((i__19844_20100 < count__19843_20099)){
var f_20101 = chunk__19842_20098.cljs$core$IIndexed$_nth$arity$2(null,i__19844_20100);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_20101], 0));


var G__20102 = seq__19841_20097;
var G__20103 = chunk__19842_20098;
var G__20104 = count__19843_20099;
var G__20105 = (i__19844_20100 + (1));
seq__19841_20097 = G__20102;
chunk__19842_20098 = G__20103;
count__19843_20099 = G__20104;
i__19844_20100 = G__20105;
continue;
} else {
var temp__5823__auto___20106 = cljs.core.seq(seq__19841_20097);
if(temp__5823__auto___20106){
var seq__19841_20107__$1 = temp__5823__auto___20106;
if(cljs.core.chunked_seq_QMARK_(seq__19841_20107__$1)){
var c__5548__auto___20108 = cljs.core.chunk_first(seq__19841_20107__$1);
var G__20109 = cljs.core.chunk_rest(seq__19841_20107__$1);
var G__20110 = c__5548__auto___20108;
var G__20111 = cljs.core.count(c__5548__auto___20108);
var G__20112 = (0);
seq__19841_20097 = G__20109;
chunk__19842_20098 = G__20110;
count__19843_20099 = G__20111;
i__19844_20100 = G__20112;
continue;
} else {
var f_20113 = cljs.core.first(seq__19841_20107__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_20113], 0));


var G__20114 = cljs.core.next(seq__19841_20107__$1);
var G__20115 = null;
var G__20116 = (0);
var G__20117 = (0);
seq__19841_20097 = G__20114;
chunk__19842_20098 = G__20115;
count__19843_20099 = G__20116;
i__19844_20100 = G__20117;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_20118 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5025__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_20118], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_20118)))?cljs.core.second(arglists_20118):arglists_20118)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__19851_20122 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__19852_20123 = null;
var count__19853_20124 = (0);
var i__19854_20125 = (0);
while(true){
if((i__19854_20125 < count__19853_20124)){
var vec__19872_20126 = chunk__19852_20123.cljs$core$IIndexed$_nth$arity$2(null,i__19854_20125);
var name_20127 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19872_20126,(0),null);
var map__19875_20128 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19872_20126,(1),null);
var map__19875_20129__$1 = cljs.core.__destructure_map(map__19875_20128);
var doc_20130 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19875_20129__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_20131 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19875_20129__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_20127], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_20131], 0));

if(cljs.core.truth_(doc_20130)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_20130], 0));
} else {
}


var G__20133 = seq__19851_20122;
var G__20134 = chunk__19852_20123;
var G__20135 = count__19853_20124;
var G__20136 = (i__19854_20125 + (1));
seq__19851_20122 = G__20133;
chunk__19852_20123 = G__20134;
count__19853_20124 = G__20135;
i__19854_20125 = G__20136;
continue;
} else {
var temp__5823__auto___20137 = cljs.core.seq(seq__19851_20122);
if(temp__5823__auto___20137){
var seq__19851_20138__$1 = temp__5823__auto___20137;
if(cljs.core.chunked_seq_QMARK_(seq__19851_20138__$1)){
var c__5548__auto___20139 = cljs.core.chunk_first(seq__19851_20138__$1);
var G__20140 = cljs.core.chunk_rest(seq__19851_20138__$1);
var G__20141 = c__5548__auto___20139;
var G__20142 = cljs.core.count(c__5548__auto___20139);
var G__20143 = (0);
seq__19851_20122 = G__20140;
chunk__19852_20123 = G__20141;
count__19853_20124 = G__20142;
i__19854_20125 = G__20143;
continue;
} else {
var vec__19876_20144 = cljs.core.first(seq__19851_20138__$1);
var name_20145 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19876_20144,(0),null);
var map__19879_20146 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19876_20144,(1),null);
var map__19879_20147__$1 = cljs.core.__destructure_map(map__19879_20146);
var doc_20148 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19879_20147__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_20149 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19879_20147__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_20145], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_20149], 0));

if(cljs.core.truth_(doc_20148)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_20148], 0));
} else {
}


var G__20150 = cljs.core.next(seq__19851_20138__$1);
var G__20151 = null;
var G__20152 = (0);
var G__20153 = (0);
seq__19851_20122 = G__20150;
chunk__19852_20123 = G__20151;
count__19853_20124 = G__20152;
i__19854_20125 = G__20153;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5823__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n)),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5823__auto__)){
var fnspec = temp__5823__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__19881 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__19882 = null;
var count__19883 = (0);
var i__19884 = (0);
while(true){
if((i__19884 < count__19883)){
var role = chunk__19882.cljs$core$IIndexed$_nth$arity$2(null,i__19884);
var temp__5823__auto___20156__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5823__auto___20156__$1)){
var spec_20157 = temp__5823__auto___20156__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_20157)], 0));
} else {
}


var G__20158 = seq__19881;
var G__20159 = chunk__19882;
var G__20160 = count__19883;
var G__20161 = (i__19884 + (1));
seq__19881 = G__20158;
chunk__19882 = G__20159;
count__19883 = G__20160;
i__19884 = G__20161;
continue;
} else {
var temp__5823__auto____$1 = cljs.core.seq(seq__19881);
if(temp__5823__auto____$1){
var seq__19881__$1 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__19881__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__19881__$1);
var G__20162 = cljs.core.chunk_rest(seq__19881__$1);
var G__20163 = c__5548__auto__;
var G__20164 = cljs.core.count(c__5548__auto__);
var G__20165 = (0);
seq__19881 = G__20162;
chunk__19882 = G__20163;
count__19883 = G__20164;
i__19884 = G__20165;
continue;
} else {
var role = cljs.core.first(seq__19881__$1);
var temp__5823__auto___20166__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5823__auto___20166__$2)){
var spec_20167 = temp__5823__auto___20166__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_20167)], 0));
} else {
}


var G__20168 = cljs.core.next(seq__19881__$1);
var G__20169 = null;
var G__20170 = (0);
var G__20171 = (0);
seq__19881 = G__20168;
chunk__19882 = G__20169;
count__19883 = G__20170;
i__19884 = G__20171;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__19983 = datafied_throwable;
var map__19983__$1 = cljs.core.__destructure_map(map__19983);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19983__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19983__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__19983__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__19984 = cljs.core.last(via);
var map__19984__$1 = cljs.core.__destructure_map(map__19984);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19984__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19984__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19984__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__19985 = data;
var map__19985__$1 = cljs.core.__destructure_map(map__19985);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19985__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19985__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19985__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__19986 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__19986__$1 = cljs.core.__destructure_map(map__19986);
var top_data = map__19986__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19986__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__19987 = phase;
var G__19987__$1 = (((G__19987 instanceof cljs.core.Keyword))?G__19987.fqn:null);
switch (G__19987__$1) {
case "read-source":
var map__19988 = data;
var map__19988__$1 = cljs.core.__destructure_map(map__19988);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19988__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19988__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__19989 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__19989__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19989,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__19989);
var G__19989__$2 = (cljs.core.truth_((function (){var fexpr__19991 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__19991.cljs$core$IFn$_invoke$arity$1 ? fexpr__19991.cljs$core$IFn$_invoke$arity$1(source) : fexpr__19991.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__19989__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__19989__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19989__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__19989__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__19993 = top_data;
var G__19993__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19993,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__19993);
var G__19993__$2 = (cljs.core.truth_((function (){var fexpr__19995 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__19995.cljs$core$IFn$_invoke$arity$1 ? fexpr__19995.cljs$core$IFn$_invoke$arity$1(source) : fexpr__19995.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__19993__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__19993__$1);
var G__19993__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19993__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__19993__$2);
var G__19993__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19993__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__19993__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__19993__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__19993__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__19999 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19999,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19999,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19999,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__19999,(3),null);
var G__20002 = top_data;
var G__20002__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20002,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__20002);
var G__20002__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20002__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__20002__$1);
var G__20002__$3 = (cljs.core.truth_((function (){var and__5023__auto__ = source__$1;
if(cljs.core.truth_(and__5023__auto__)){
return method;
} else {
return and__5023__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20002__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__20002__$2);
var G__20002__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20002__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__20002__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20002__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__20002__$4;
}

break;
case "execution":
var vec__20012 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20012,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20012,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20012,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20012,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__19961_SHARP_){
var or__5025__auto__ = (p1__19961_SHARP_ == null);
if(or__5025__auto__){
return or__5025__auto__;
} else {
var fexpr__20017 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__20017.cljs$core$IFn$_invoke$arity$1 ? fexpr__20017.cljs$core$IFn$_invoke$arity$1(p1__19961_SHARP_) : fexpr__20017.call(null,p1__19961_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5025__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return line;
}
})();
var G__20019 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__20019__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20019,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__20019);
var G__20019__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20019__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__20019__$1);
var G__20019__$3 = (cljs.core.truth_((function (){var or__5025__auto__ = fn;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
var and__5023__auto__ = source__$1;
if(cljs.core.truth_(and__5023__auto__)){
return method;
} else {
return and__5023__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20019__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5025__auto__ = fn;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__20019__$2);
var G__20019__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20019__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__20019__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20019__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__20019__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__19987__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__20036){
var map__20037 = p__20036;
var map__20037__$1 = cljs.core.__destructure_map(map__20037);
var triage_data = map__20037__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20037__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20037__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20037__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20037__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20037__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20037__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20037__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20037__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5025__auto__ = source;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5025__auto__ = line;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name((function (){var or__5025__auto__ = class$;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__20040 = phase;
var G__20040__$1 = (((G__20040 instanceof cljs.core.Keyword))?G__20040.fqn:null);
switch (G__20040__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null,"Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__20042 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__20043 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__20044 = loc;
var G__20045 = (cljs.core.truth_(spec)?(function (){var sb__5670__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__20046_20182 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__20047_20183 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__20048_20184 = true;
var _STAR_print_fn_STAR__temp_val__20049_20185 = (function (x__5671__auto__){
return sb__5670__auto__.append(x__5671__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__20048_20184);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__20049_20185);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__20033_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__20033_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__20047_20183);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__20046_20182);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5670__auto__);
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null,"%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__20042,G__20043,G__20044,G__20045) : format.call(null,G__20042,G__20043,G__20044,G__20045));

break;
case "macroexpansion":
var G__20052 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__20053 = cause_type;
var G__20054 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__20055 = loc;
var G__20056 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__20052,G__20053,G__20054,G__20055,G__20056) : format.call(null,G__20052,G__20053,G__20054,G__20055,G__20056));

break;
case "compile-syntax-check":
var G__20058 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__20059 = cause_type;
var G__20060 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__20061 = loc;
var G__20062 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__20058,G__20059,G__20060,G__20061,G__20062) : format.call(null,G__20058,G__20059,G__20060,G__20061,G__20062));

break;
case "compilation":
var G__20067 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__20068 = cause_type;
var G__20069 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__20070 = loc;
var G__20071 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__20067,G__20068,G__20069,G__20070,G__20071) : format.call(null,G__20067,G__20068,G__20069,G__20070,G__20071));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__20072 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__20073 = symbol;
var G__20074 = loc;
var G__20075 = (function (){var sb__5670__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__20077_20196 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__20078_20197 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__20079_20198 = true;
var _STAR_print_fn_STAR__temp_val__20080_20199 = (function (x__5671__auto__){
return sb__5670__auto__.append(x__5671__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__20079_20198);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__20080_20199);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__20034_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__20034_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__20078_20197);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__20077_20196);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5670__auto__);
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__20072,G__20073,G__20074,G__20075) : format.call(null,G__20072,G__20073,G__20074,G__20075));
} else {
var G__20082 = "Execution error%s at %s(%s).\n%s\n";
var G__20083 = cause_type;
var G__20084 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__20085 = loc;
var G__20086 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__20082,G__20083,G__20084,G__20085,G__20086) : format.call(null,G__20082,G__20083,G__20084,G__20085,G__20086));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__20040__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
