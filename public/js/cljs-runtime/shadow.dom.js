goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_12563 = (function (this$){
var x__5373__auto__ = (((this$ == null))?null:this$);
var m__5374__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5374__auto__.call(null,this$));
} else {
var m__5372__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5372__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_12563(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_12586 = (function (this$){
var x__5373__auto__ = (((this$ == null))?null:this$);
var m__5374__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5374__auto__.call(null,this$));
} else {
var m__5372__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5372__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_12586(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__11844 = coll;
var G__11845 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__11844,G__11845) : shadow.dom.lazy_native_coll_seq.call(null,G__11844,G__11845));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5025__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null);
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__11858 = arguments.length;
switch (G__11858) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__11865 = arguments.length;
switch (G__11865) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__11868 = arguments.length;
switch (G__11868) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__11872 = arguments.length;
switch (G__11872) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__11876 = arguments.length;
switch (G__11876) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__11878 = arguments.length;
switch (G__11878) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5025__auto__ = (!((typeof document !== 'undefined')));
if(or__5025__auto__){
return or__5025__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
}));
}catch (e11887){if((e11887 instanceof Object)){
var e = e11887;
return console.log("didnt support attachEvent",el,e);
} else {
throw e11887;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5025__auto__ = (!((typeof document !== 'undefined')));
if(or__5025__auto__){
return or__5025__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__11896 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__11897 = null;
var count__11898 = (0);
var i__11899 = (0);
while(true){
if((i__11899 < count__11898)){
var el = chunk__11897.cljs$core$IIndexed$_nth$arity$2(null,i__11899);
var handler_12692__$1 = ((function (seq__11896,chunk__11897,count__11898,i__11899,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__11896,chunk__11897,count__11898,i__11899,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_12692__$1);


var G__12693 = seq__11896;
var G__12694 = chunk__11897;
var G__12695 = count__11898;
var G__12696 = (i__11899 + (1));
seq__11896 = G__12693;
chunk__11897 = G__12694;
count__11898 = G__12695;
i__11899 = G__12696;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__11896);
if(temp__5823__auto__){
var seq__11896__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__11896__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__11896__$1);
var G__12703 = cljs.core.chunk_rest(seq__11896__$1);
var G__12704 = c__5548__auto__;
var G__12705 = cljs.core.count(c__5548__auto__);
var G__12706 = (0);
seq__11896 = G__12703;
chunk__11897 = G__12704;
count__11898 = G__12705;
i__11899 = G__12706;
continue;
} else {
var el = cljs.core.first(seq__11896__$1);
var handler_12707__$1 = ((function (seq__11896,chunk__11897,count__11898,i__11899,el,seq__11896__$1,temp__5823__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__11896,chunk__11897,count__11898,i__11899,el,seq__11896__$1,temp__5823__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_12707__$1);


var G__12709 = cljs.core.next(seq__11896__$1);
var G__12710 = null;
var G__12711 = (0);
var G__12712 = (0);
seq__11896 = G__12709;
chunk__11897 = G__12710;
count__11898 = G__12711;
i__11899 = G__12712;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__11910 = arguments.length;
switch (G__11910) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__11913 = cljs.core.seq(events);
var chunk__11914 = null;
var count__11915 = (0);
var i__11916 = (0);
while(true){
if((i__11916 < count__11915)){
var vec__11924 = chunk__11914.cljs$core$IIndexed$_nth$arity$2(null,i__11916);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11924,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11924,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__12727 = seq__11913;
var G__12728 = chunk__11914;
var G__12729 = count__11915;
var G__12730 = (i__11916 + (1));
seq__11913 = G__12727;
chunk__11914 = G__12728;
count__11915 = G__12729;
i__11916 = G__12730;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__11913);
if(temp__5823__auto__){
var seq__11913__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__11913__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__11913__$1);
var G__12731 = cljs.core.chunk_rest(seq__11913__$1);
var G__12732 = c__5548__auto__;
var G__12733 = cljs.core.count(c__5548__auto__);
var G__12734 = (0);
seq__11913 = G__12731;
chunk__11914 = G__12732;
count__11915 = G__12733;
i__11916 = G__12734;
continue;
} else {
var vec__11927 = cljs.core.first(seq__11913__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11927,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11927,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__12735 = cljs.core.next(seq__11913__$1);
var G__12736 = null;
var G__12737 = (0);
var G__12738 = (0);
seq__11913 = G__12735;
chunk__11914 = G__12736;
count__11915 = G__12737;
i__11916 = G__12738;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__11932 = cljs.core.seq(styles);
var chunk__11933 = null;
var count__11934 = (0);
var i__11935 = (0);
while(true){
if((i__11935 < count__11934)){
var vec__11944 = chunk__11933.cljs$core$IIndexed$_nth$arity$2(null,i__11935);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11944,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11944,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__12748 = seq__11932;
var G__12749 = chunk__11933;
var G__12750 = count__11934;
var G__12751 = (i__11935 + (1));
seq__11932 = G__12748;
chunk__11933 = G__12749;
count__11934 = G__12750;
i__11935 = G__12751;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__11932);
if(temp__5823__auto__){
var seq__11932__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__11932__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__11932__$1);
var G__12753 = cljs.core.chunk_rest(seq__11932__$1);
var G__12754 = c__5548__auto__;
var G__12755 = cljs.core.count(c__5548__auto__);
var G__12756 = (0);
seq__11932 = G__12753;
chunk__11933 = G__12754;
count__11934 = G__12755;
i__11935 = G__12756;
continue;
} else {
var vec__11950 = cljs.core.first(seq__11932__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11950,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11950,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__12757 = cljs.core.next(seq__11932__$1);
var G__12758 = null;
var G__12759 = (0);
var G__12760 = (0);
seq__11932 = G__12757;
chunk__11933 = G__12758;
count__11934 = G__12759;
i__11935 = G__12760;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__11956_12761 = key;
var G__11956_12762__$1 = (((G__11956_12761 instanceof cljs.core.Keyword))?G__11956_12761.fqn:null);
switch (G__11956_12762__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_12776 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5025__auto__ = goog.string.startsWith(ks_12776,"data-");
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return goog.string.startsWith(ks_12776,"aria-");
}
})())){
el.setAttribute(ks_12776,value);
} else {
(el[ks_12776] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__11988){
var map__11989 = p__11988;
var map__11989__$1 = cljs.core.__destructure_map(map__11989);
var props = map__11989__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__11989__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__11990 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11990,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11990,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__11990,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__12000 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__12000,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__12000;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__12002 = arguments.length;
switch (G__12002) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5823__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5823__auto__)){
var n = temp__5823__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5823__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5823__auto__)){
var n = temp__5823__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__12007){
var vec__12008 = p__12007;
var seq__12009 = cljs.core.seq(vec__12008);
var first__12010 = cljs.core.first(seq__12009);
var seq__12009__$1 = cljs.core.next(seq__12009);
var nn = first__12010;
var first__12010__$1 = cljs.core.first(seq__12009__$1);
var seq__12009__$2 = cljs.core.next(seq__12009__$1);
var np = first__12010__$1;
var nc = seq__12009__$2;
var node = vec__12008;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__12012 = nn;
var G__12013 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__12012,G__12013) : create_fn.call(null,G__12012,G__12013));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null,nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__12014 = nn;
var G__12015 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__12014,G__12015) : create_fn.call(null,G__12014,G__12015));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__12017 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12017,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12017,(1),null);
var seq__12020_12844 = cljs.core.seq(node_children);
var chunk__12021_12845 = null;
var count__12022_12846 = (0);
var i__12023_12847 = (0);
while(true){
if((i__12023_12847 < count__12022_12846)){
var child_struct_12848 = chunk__12021_12845.cljs$core$IIndexed$_nth$arity$2(null,i__12023_12847);
var children_12850 = shadow.dom.dom_node(child_struct_12848);
if(cljs.core.seq_QMARK_(children_12850)){
var seq__12043_12851 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_12850));
var chunk__12045_12852 = null;
var count__12046_12853 = (0);
var i__12047_12854 = (0);
while(true){
if((i__12047_12854 < count__12046_12853)){
var child_12856 = chunk__12045_12852.cljs$core$IIndexed$_nth$arity$2(null,i__12047_12854);
if(cljs.core.truth_(child_12856)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12856);


var G__12857 = seq__12043_12851;
var G__12859 = chunk__12045_12852;
var G__12860 = count__12046_12853;
var G__12861 = (i__12047_12854 + (1));
seq__12043_12851 = G__12857;
chunk__12045_12852 = G__12859;
count__12046_12853 = G__12860;
i__12047_12854 = G__12861;
continue;
} else {
var G__12862 = seq__12043_12851;
var G__12863 = chunk__12045_12852;
var G__12864 = count__12046_12853;
var G__12865 = (i__12047_12854 + (1));
seq__12043_12851 = G__12862;
chunk__12045_12852 = G__12863;
count__12046_12853 = G__12864;
i__12047_12854 = G__12865;
continue;
}
} else {
var temp__5823__auto___12866 = cljs.core.seq(seq__12043_12851);
if(temp__5823__auto___12866){
var seq__12043_12867__$1 = temp__5823__auto___12866;
if(cljs.core.chunked_seq_QMARK_(seq__12043_12867__$1)){
var c__5548__auto___12879 = cljs.core.chunk_first(seq__12043_12867__$1);
var G__12884 = cljs.core.chunk_rest(seq__12043_12867__$1);
var G__12885 = c__5548__auto___12879;
var G__12886 = cljs.core.count(c__5548__auto___12879);
var G__12887 = (0);
seq__12043_12851 = G__12884;
chunk__12045_12852 = G__12885;
count__12046_12853 = G__12886;
i__12047_12854 = G__12887;
continue;
} else {
var child_12888 = cljs.core.first(seq__12043_12867__$1);
if(cljs.core.truth_(child_12888)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12888);


var G__12889 = cljs.core.next(seq__12043_12867__$1);
var G__12890 = null;
var G__12891 = (0);
var G__12892 = (0);
seq__12043_12851 = G__12889;
chunk__12045_12852 = G__12890;
count__12046_12853 = G__12891;
i__12047_12854 = G__12892;
continue;
} else {
var G__12893 = cljs.core.next(seq__12043_12867__$1);
var G__12894 = null;
var G__12895 = (0);
var G__12896 = (0);
seq__12043_12851 = G__12893;
chunk__12045_12852 = G__12894;
count__12046_12853 = G__12895;
i__12047_12854 = G__12896;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_12850);
}


var G__12897 = seq__12020_12844;
var G__12898 = chunk__12021_12845;
var G__12899 = count__12022_12846;
var G__12900 = (i__12023_12847 + (1));
seq__12020_12844 = G__12897;
chunk__12021_12845 = G__12898;
count__12022_12846 = G__12899;
i__12023_12847 = G__12900;
continue;
} else {
var temp__5823__auto___12901 = cljs.core.seq(seq__12020_12844);
if(temp__5823__auto___12901){
var seq__12020_12902__$1 = temp__5823__auto___12901;
if(cljs.core.chunked_seq_QMARK_(seq__12020_12902__$1)){
var c__5548__auto___12903 = cljs.core.chunk_first(seq__12020_12902__$1);
var G__12904 = cljs.core.chunk_rest(seq__12020_12902__$1);
var G__12905 = c__5548__auto___12903;
var G__12906 = cljs.core.count(c__5548__auto___12903);
var G__12907 = (0);
seq__12020_12844 = G__12904;
chunk__12021_12845 = G__12905;
count__12022_12846 = G__12906;
i__12023_12847 = G__12907;
continue;
} else {
var child_struct_12909 = cljs.core.first(seq__12020_12902__$1);
var children_12910 = shadow.dom.dom_node(child_struct_12909);
if(cljs.core.seq_QMARK_(children_12910)){
var seq__12054_12911 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_12910));
var chunk__12056_12912 = null;
var count__12057_12913 = (0);
var i__12058_12914 = (0);
while(true){
if((i__12058_12914 < count__12057_12913)){
var child_12923 = chunk__12056_12912.cljs$core$IIndexed$_nth$arity$2(null,i__12058_12914);
if(cljs.core.truth_(child_12923)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12923);


var G__12926 = seq__12054_12911;
var G__12927 = chunk__12056_12912;
var G__12928 = count__12057_12913;
var G__12929 = (i__12058_12914 + (1));
seq__12054_12911 = G__12926;
chunk__12056_12912 = G__12927;
count__12057_12913 = G__12928;
i__12058_12914 = G__12929;
continue;
} else {
var G__12930 = seq__12054_12911;
var G__12931 = chunk__12056_12912;
var G__12932 = count__12057_12913;
var G__12933 = (i__12058_12914 + (1));
seq__12054_12911 = G__12930;
chunk__12056_12912 = G__12931;
count__12057_12913 = G__12932;
i__12058_12914 = G__12933;
continue;
}
} else {
var temp__5823__auto___12935__$1 = cljs.core.seq(seq__12054_12911);
if(temp__5823__auto___12935__$1){
var seq__12054_12936__$1 = temp__5823__auto___12935__$1;
if(cljs.core.chunked_seq_QMARK_(seq__12054_12936__$1)){
var c__5548__auto___12939 = cljs.core.chunk_first(seq__12054_12936__$1);
var G__12940 = cljs.core.chunk_rest(seq__12054_12936__$1);
var G__12941 = c__5548__auto___12939;
var G__12942 = cljs.core.count(c__5548__auto___12939);
var G__12943 = (0);
seq__12054_12911 = G__12940;
chunk__12056_12912 = G__12941;
count__12057_12913 = G__12942;
i__12058_12914 = G__12943;
continue;
} else {
var child_12945 = cljs.core.first(seq__12054_12936__$1);
if(cljs.core.truth_(child_12945)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_12945);


var G__12947 = cljs.core.next(seq__12054_12936__$1);
var G__12949 = null;
var G__12950 = (0);
var G__12951 = (0);
seq__12054_12911 = G__12947;
chunk__12056_12912 = G__12949;
count__12057_12913 = G__12950;
i__12058_12914 = G__12951;
continue;
} else {
var G__12952 = cljs.core.next(seq__12054_12936__$1);
var G__12953 = null;
var G__12954 = (0);
var G__12955 = (0);
seq__12054_12911 = G__12952;
chunk__12056_12912 = G__12953;
count__12057_12913 = G__12954;
i__12058_12914 = G__12955;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_12910);
}


var G__12956 = cljs.core.next(seq__12020_12902__$1);
var G__12957 = null;
var G__12958 = (0);
var G__12959 = (0);
seq__12020_12844 = G__12956;
chunk__12021_12845 = G__12957;
count__12022_12846 = G__12958;
i__12023_12847 = G__12959;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__12070 = cljs.core.seq(node);
var chunk__12071 = null;
var count__12072 = (0);
var i__12073 = (0);
while(true){
if((i__12073 < count__12072)){
var n = chunk__12071.cljs$core$IIndexed$_nth$arity$2(null,i__12073);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__12976 = seq__12070;
var G__12977 = chunk__12071;
var G__12978 = count__12072;
var G__12979 = (i__12073 + (1));
seq__12070 = G__12976;
chunk__12071 = G__12977;
count__12072 = G__12978;
i__12073 = G__12979;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__12070);
if(temp__5823__auto__){
var seq__12070__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12070__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__12070__$1);
var G__12985 = cljs.core.chunk_rest(seq__12070__$1);
var G__12986 = c__5548__auto__;
var G__12987 = cljs.core.count(c__5548__auto__);
var G__12988 = (0);
seq__12070 = G__12985;
chunk__12071 = G__12986;
count__12072 = G__12987;
i__12073 = G__12988;
continue;
} else {
var n = cljs.core.first(seq__12070__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__12991 = cljs.core.next(seq__12070__$1);
var G__12992 = null;
var G__12993 = (0);
var G__12994 = (0);
seq__12070 = G__12991;
chunk__12071 = G__12992;
count__12072 = G__12993;
i__12073 = G__12994;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__12075 = arguments.length;
switch (G__12075) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__12078 = arguments.length;
switch (G__12078) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__12083 = arguments.length;
switch (G__12083) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5025__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5755__auto__ = [];
var len__5749__auto___13030 = arguments.length;
var i__5750__auto___13031 = (0);
while(true){
if((i__5750__auto___13031 < len__5749__auto___13030)){
args__5755__auto__.push((arguments[i__5750__auto___13031]));

var G__13032 = (i__5750__auto___13031 + (1));
i__5750__auto___13031 = G__13032;
continue;
} else {
}
break;
}

var argseq__5756__auto__ = ((((0) < args__5755__auto__.length))?(new cljs.core.IndexedSeq(args__5755__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5756__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__12088_13034 = cljs.core.seq(nodes);
var chunk__12089_13035 = null;
var count__12090_13036 = (0);
var i__12091_13037 = (0);
while(true){
if((i__12091_13037 < count__12090_13036)){
var node_13038 = chunk__12089_13035.cljs$core$IIndexed$_nth$arity$2(null,i__12091_13037);
fragment.appendChild(shadow.dom._to_dom(node_13038));


var G__13041 = seq__12088_13034;
var G__13042 = chunk__12089_13035;
var G__13043 = count__12090_13036;
var G__13044 = (i__12091_13037 + (1));
seq__12088_13034 = G__13041;
chunk__12089_13035 = G__13042;
count__12090_13036 = G__13043;
i__12091_13037 = G__13044;
continue;
} else {
var temp__5823__auto___13046 = cljs.core.seq(seq__12088_13034);
if(temp__5823__auto___13046){
var seq__12088_13047__$1 = temp__5823__auto___13046;
if(cljs.core.chunked_seq_QMARK_(seq__12088_13047__$1)){
var c__5548__auto___13048 = cljs.core.chunk_first(seq__12088_13047__$1);
var G__13049 = cljs.core.chunk_rest(seq__12088_13047__$1);
var G__13050 = c__5548__auto___13048;
var G__13051 = cljs.core.count(c__5548__auto___13048);
var G__13052 = (0);
seq__12088_13034 = G__13049;
chunk__12089_13035 = G__13050;
count__12090_13036 = G__13051;
i__12091_13037 = G__13052;
continue;
} else {
var node_13053 = cljs.core.first(seq__12088_13047__$1);
fragment.appendChild(shadow.dom._to_dom(node_13053));


var G__13054 = cljs.core.next(seq__12088_13047__$1);
var G__13055 = null;
var G__13056 = (0);
var G__13057 = (0);
seq__12088_13034 = G__13054;
chunk__12089_13035 = G__13055;
count__12090_13036 = G__13056;
i__12091_13037 = G__13057;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq12087){
var self__5735__auto__ = this;
return self__5735__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq12087));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__12099_13058 = cljs.core.seq(scripts);
var chunk__12100_13059 = null;
var count__12101_13060 = (0);
var i__12102_13061 = (0);
while(true){
if((i__12102_13061 < count__12101_13060)){
var vec__12110_13062 = chunk__12100_13059.cljs$core$IIndexed$_nth$arity$2(null,i__12102_13061);
var script_tag_13063 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12110_13062,(0),null);
var script_body_13064 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12110_13062,(1),null);
eval(script_body_13064);


var G__13065 = seq__12099_13058;
var G__13066 = chunk__12100_13059;
var G__13067 = count__12101_13060;
var G__13068 = (i__12102_13061 + (1));
seq__12099_13058 = G__13065;
chunk__12100_13059 = G__13066;
count__12101_13060 = G__13067;
i__12102_13061 = G__13068;
continue;
} else {
var temp__5823__auto___13069 = cljs.core.seq(seq__12099_13058);
if(temp__5823__auto___13069){
var seq__12099_13070__$1 = temp__5823__auto___13069;
if(cljs.core.chunked_seq_QMARK_(seq__12099_13070__$1)){
var c__5548__auto___13071 = cljs.core.chunk_first(seq__12099_13070__$1);
var G__13072 = cljs.core.chunk_rest(seq__12099_13070__$1);
var G__13073 = c__5548__auto___13071;
var G__13074 = cljs.core.count(c__5548__auto___13071);
var G__13075 = (0);
seq__12099_13058 = G__13072;
chunk__12100_13059 = G__13073;
count__12101_13060 = G__13074;
i__12102_13061 = G__13075;
continue;
} else {
var vec__12113_13076 = cljs.core.first(seq__12099_13070__$1);
var script_tag_13077 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12113_13076,(0),null);
var script_body_13078 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12113_13076,(1),null);
eval(script_body_13078);


var G__13079 = cljs.core.next(seq__12099_13070__$1);
var G__13080 = null;
var G__13081 = (0);
var G__13082 = (0);
seq__12099_13058 = G__13079;
chunk__12100_13059 = G__13080;
count__12101_13060 = G__13081;
i__12102_13061 = G__13082;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__12120){
var vec__12121 = p__12120;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12121,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12121,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__12125 = arguments.length;
switch (G__12125) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__12129 = cljs.core.seq(style_keys);
var chunk__12130 = null;
var count__12131 = (0);
var i__12132 = (0);
while(true){
if((i__12132 < count__12131)){
var it = chunk__12130.cljs$core$IIndexed$_nth$arity$2(null,i__12132);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__13093 = seq__12129;
var G__13094 = chunk__12130;
var G__13095 = count__12131;
var G__13096 = (i__12132 + (1));
seq__12129 = G__13093;
chunk__12130 = G__13094;
count__12131 = G__13095;
i__12132 = G__13096;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__12129);
if(temp__5823__auto__){
var seq__12129__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__12129__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__12129__$1);
var G__13097 = cljs.core.chunk_rest(seq__12129__$1);
var G__13098 = c__5548__auto__;
var G__13099 = cljs.core.count(c__5548__auto__);
var G__13100 = (0);
seq__12129 = G__13097;
chunk__12130 = G__13098;
count__12131 = G__13099;
i__12132 = G__13100;
continue;
} else {
var it = cljs.core.first(seq__12129__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__13101 = cljs.core.next(seq__12129__$1);
var G__13102 = null;
var G__13103 = (0);
var G__13104 = (0);
seq__12129 = G__13101;
chunk__12130 = G__13102;
count__12131 = G__13103;
i__12132 = G__13104;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5323__auto__,k__5324__auto__){
var self__ = this;
var this__5323__auto____$1 = this;
return this__5323__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5324__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5325__auto__,k12134,else__5326__auto__){
var self__ = this;
var this__5325__auto____$1 = this;
var G__12138 = k12134;
var G__12138__$1 = (((G__12138 instanceof cljs.core.Keyword))?G__12138.fqn:null);
switch (G__12138__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k12134,else__5326__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5343__auto__,f__5344__auto__,init__5345__auto__){
var self__ = this;
var this__5343__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5346__auto__,p__12139){
var vec__12140 = p__12139;
var k__5347__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12140,(0),null);
var v__5348__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12140,(1),null);
return (f__5344__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5344__auto__.cljs$core$IFn$_invoke$arity$3(ret__5346__auto__,k__5347__auto__,v__5348__auto__) : f__5344__auto__.call(null,ret__5346__auto__,k__5347__auto__,v__5348__auto__));
}),init__5345__auto__,this__5343__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5338__auto__,writer__5339__auto__,opts__5340__auto__){
var self__ = this;
var this__5338__auto____$1 = this;
var pr_pair__5341__auto__ = (function (keyval__5342__auto__){
return cljs.core.pr_sequential_writer(writer__5339__auto__,cljs.core.pr_writer,""," ","",opts__5340__auto__,keyval__5342__auto__);
});
return cljs.core.pr_sequential_writer(writer__5339__auto__,pr_pair__5341__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5340__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__12133){
var self__ = this;
var G__12133__$1 = this;
return (new cljs.core.RecordIter((0),G__12133__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5321__auto__){
var self__ = this;
var this__5321__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5318__auto__){
var self__ = this;
var this__5318__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5327__auto__){
var self__ = this;
var this__5327__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5319__auto__){
var self__ = this;
var this__5319__auto____$1 = this;
var h__5134__auto__ = self__.__hash;
if((!((h__5134__auto__ == null)))){
return h__5134__auto__;
} else {
var h__5134__auto____$1 = (function (coll__5320__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5320__auto__));
})(this__5319__auto____$1);
(self__.__hash = h__5134__auto____$1);

return h__5134__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this12135,other12136){
var self__ = this;
var this12135__$1 = this;
return (((!((other12136 == null)))) && ((((this12135__$1.constructor === other12136.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12135__$1.x,other12136.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12135__$1.y,other12136.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12135__$1.__extmap,other12136.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5333__auto__,k__5334__auto__){
var self__ = this;
var this__5333__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5334__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5333__auto____$1),self__.__meta),k__5334__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5334__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5330__auto__,k12134){
var self__ = this;
var this__5330__auto____$1 = this;
var G__12147 = k12134;
var G__12147__$1 = (((G__12147 instanceof cljs.core.Keyword))?G__12147.fqn:null);
switch (G__12147__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k12134);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5331__auto__,k__5332__auto__,G__12133){
var self__ = this;
var this__5331__auto____$1 = this;
var pred__12148 = cljs.core.keyword_identical_QMARK_;
var expr__12149 = k__5332__auto__;
if(cljs.core.truth_((pred__12148.cljs$core$IFn$_invoke$arity$2 ? pred__12148.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__12149) : pred__12148.call(null,new cljs.core.Keyword(null,"x","x",2099068185),expr__12149)))){
return (new shadow.dom.Coordinate(G__12133,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__12148.cljs$core$IFn$_invoke$arity$2 ? pred__12148.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__12149) : pred__12148.call(null,new cljs.core.Keyword(null,"y","y",-1757859776),expr__12149)))){
return (new shadow.dom.Coordinate(self__.x,G__12133,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5332__auto__,G__12133),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5336__auto__){
var self__ = this;
var this__5336__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5322__auto__,G__12133){
var self__ = this;
var this__5322__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__12133,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5328__auto__,entry__5329__auto__){
var self__ = this;
var this__5328__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5329__auto__)){
return this__5328__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5329__auto__,(0)),cljs.core._nth(entry__5329__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5328__auto____$1,entry__5329__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5369__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5369__auto__,writer__5370__auto__){
return cljs.core._write(writer__5370__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__12137){
var extmap__5365__auto__ = (function (){var G__12154 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__12137,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__12137)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__12154);
} else {
return G__12154;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__12137),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__12137),null,cljs.core.not_empty(extmap__5365__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5323__auto__,k__5324__auto__){
var self__ = this;
var this__5323__auto____$1 = this;
return this__5323__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5324__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5325__auto__,k12160,else__5326__auto__){
var self__ = this;
var this__5325__auto____$1 = this;
var G__12171 = k12160;
var G__12171__$1 = (((G__12171 instanceof cljs.core.Keyword))?G__12171.fqn:null);
switch (G__12171__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k12160,else__5326__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5343__auto__,f__5344__auto__,init__5345__auto__){
var self__ = this;
var this__5343__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5346__auto__,p__12172){
var vec__12173 = p__12172;
var k__5347__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12173,(0),null);
var v__5348__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12173,(1),null);
return (f__5344__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5344__auto__.cljs$core$IFn$_invoke$arity$3(ret__5346__auto__,k__5347__auto__,v__5348__auto__) : f__5344__auto__.call(null,ret__5346__auto__,k__5347__auto__,v__5348__auto__));
}),init__5345__auto__,this__5343__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5338__auto__,writer__5339__auto__,opts__5340__auto__){
var self__ = this;
var this__5338__auto____$1 = this;
var pr_pair__5341__auto__ = (function (keyval__5342__auto__){
return cljs.core.pr_sequential_writer(writer__5339__auto__,cljs.core.pr_writer,""," ","",opts__5340__auto__,keyval__5342__auto__);
});
return cljs.core.pr_sequential_writer(writer__5339__auto__,pr_pair__5341__auto__,"#shadow.dom.Size{",", ","}",opts__5340__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__12159){
var self__ = this;
var G__12159__$1 = this;
return (new cljs.core.RecordIter((0),G__12159__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5321__auto__){
var self__ = this;
var this__5321__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5318__auto__){
var self__ = this;
var this__5318__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5327__auto__){
var self__ = this;
var this__5327__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5319__auto__){
var self__ = this;
var this__5319__auto____$1 = this;
var h__5134__auto__ = self__.__hash;
if((!((h__5134__auto__ == null)))){
return h__5134__auto__;
} else {
var h__5134__auto____$1 = (function (coll__5320__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5320__auto__));
})(this__5319__auto____$1);
(self__.__hash = h__5134__auto____$1);

return h__5134__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this12161,other12162){
var self__ = this;
var this12161__$1 = this;
return (((!((other12162 == null)))) && ((((this12161__$1.constructor === other12162.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12161__$1.w,other12162.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12161__$1.h,other12162.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this12161__$1.__extmap,other12162.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5333__auto__,k__5334__auto__){
var self__ = this;
var this__5333__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5334__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5333__auto____$1),self__.__meta),k__5334__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5334__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5330__auto__,k12160){
var self__ = this;
var this__5330__auto____$1 = this;
var G__12199 = k12160;
var G__12199__$1 = (((G__12199 instanceof cljs.core.Keyword))?G__12199.fqn:null);
switch (G__12199__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k12160);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5331__auto__,k__5332__auto__,G__12159){
var self__ = this;
var this__5331__auto____$1 = this;
var pred__12202 = cljs.core.keyword_identical_QMARK_;
var expr__12203 = k__5332__auto__;
if(cljs.core.truth_((pred__12202.cljs$core$IFn$_invoke$arity$2 ? pred__12202.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__12203) : pred__12202.call(null,new cljs.core.Keyword(null,"w","w",354169001),expr__12203)))){
return (new shadow.dom.Size(G__12159,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__12202.cljs$core$IFn$_invoke$arity$2 ? pred__12202.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__12203) : pred__12202.call(null,new cljs.core.Keyword(null,"h","h",1109658740),expr__12203)))){
return (new shadow.dom.Size(self__.w,G__12159,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5332__auto__,G__12159),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5336__auto__){
var self__ = this;
var this__5336__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5322__auto__,G__12159){
var self__ = this;
var this__5322__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__12159,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5328__auto__,entry__5329__auto__){
var self__ = this;
var this__5328__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5329__auto__)){
return this__5328__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5329__auto__,(0)),cljs.core._nth(entry__5329__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5328__auto____$1,entry__5329__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5369__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5369__auto__,writer__5370__auto__){
return cljs.core._write(writer__5370__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__12164){
var extmap__5365__auto__ = (function (){var G__12243 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__12164,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__12164)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__12243);
} else {
return G__12243;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__12164),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__12164),null,cljs.core.not_empty(extmap__5365__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5613__auto__ = opts;
var l__5614__auto__ = a__5613__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5614__auto__)){
var G__13233 = (i + (1));
var G__13234 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__13233;
ret = G__13234;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__12272){
var vec__12273 = p__12272;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12273,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12273,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__12277 = arguments.length;
switch (G__12277) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5821__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5821__auto__)){
var child = temp__5821__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__13256 = ps;
var G__13265 = (i + (1));
el__$1 = G__13256;
i = G__13265;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null,parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__12299 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12299,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12299,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12299,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__12305_13279 = cljs.core.seq(props);
var chunk__12306_13280 = null;
var count__12307_13281 = (0);
var i__12308_13282 = (0);
while(true){
if((i__12308_13282 < count__12307_13281)){
var vec__12319_13284 = chunk__12306_13280.cljs$core$IIndexed$_nth$arity$2(null,i__12308_13282);
var k_13285 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12319_13284,(0),null);
var v_13286 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12319_13284,(1),null);
el.setAttributeNS((function (){var temp__5823__auto__ = cljs.core.namespace(k_13285);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_13285),v_13286);


var G__13287 = seq__12305_13279;
var G__13288 = chunk__12306_13280;
var G__13289 = count__12307_13281;
var G__13290 = (i__12308_13282 + (1));
seq__12305_13279 = G__13287;
chunk__12306_13280 = G__13288;
count__12307_13281 = G__13289;
i__12308_13282 = G__13290;
continue;
} else {
var temp__5823__auto___13291 = cljs.core.seq(seq__12305_13279);
if(temp__5823__auto___13291){
var seq__12305_13292__$1 = temp__5823__auto___13291;
if(cljs.core.chunked_seq_QMARK_(seq__12305_13292__$1)){
var c__5548__auto___13293 = cljs.core.chunk_first(seq__12305_13292__$1);
var G__13295 = cljs.core.chunk_rest(seq__12305_13292__$1);
var G__13296 = c__5548__auto___13293;
var G__13297 = cljs.core.count(c__5548__auto___13293);
var G__13298 = (0);
seq__12305_13279 = G__13295;
chunk__12306_13280 = G__13296;
count__12307_13281 = G__13297;
i__12308_13282 = G__13298;
continue;
} else {
var vec__12326_13303 = cljs.core.first(seq__12305_13292__$1);
var k_13304 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12326_13303,(0),null);
var v_13305 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12326_13303,(1),null);
el.setAttributeNS((function (){var temp__5823__auto____$1 = cljs.core.namespace(k_13304);
if(cljs.core.truth_(temp__5823__auto____$1)){
var ns = temp__5823__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_13304),v_13305);


var G__13306 = cljs.core.next(seq__12305_13292__$1);
var G__13307 = null;
var G__13308 = (0);
var G__13309 = (0);
seq__12305_13279 = G__13306;
chunk__12306_13280 = G__13307;
count__12307_13281 = G__13308;
i__12308_13282 = G__13309;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null);
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__12341 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12341,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__12341,(1),null);
var seq__12344_13313 = cljs.core.seq(node_children);
var chunk__12346_13314 = null;
var count__12347_13315 = (0);
var i__12348_13316 = (0);
while(true){
if((i__12348_13316 < count__12347_13315)){
var child_struct_13324 = chunk__12346_13314.cljs$core$IIndexed$_nth$arity$2(null,i__12348_13316);
if((!((child_struct_13324 == null)))){
if(typeof child_struct_13324 === 'string'){
var text_13325 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_13325),child_struct_13324].join(''));
} else {
var children_13329 = shadow.dom.svg_node(child_struct_13324);
if(cljs.core.seq_QMARK_(children_13329)){
var seq__12374_13330 = cljs.core.seq(children_13329);
var chunk__12376_13331 = null;
var count__12377_13332 = (0);
var i__12378_13333 = (0);
while(true){
if((i__12378_13333 < count__12377_13332)){
var child_13334 = chunk__12376_13331.cljs$core$IIndexed$_nth$arity$2(null,i__12378_13333);
if(cljs.core.truth_(child_13334)){
node.appendChild(child_13334);


var G__13335 = seq__12374_13330;
var G__13336 = chunk__12376_13331;
var G__13337 = count__12377_13332;
var G__13338 = (i__12378_13333 + (1));
seq__12374_13330 = G__13335;
chunk__12376_13331 = G__13336;
count__12377_13332 = G__13337;
i__12378_13333 = G__13338;
continue;
} else {
var G__13339 = seq__12374_13330;
var G__13340 = chunk__12376_13331;
var G__13341 = count__12377_13332;
var G__13342 = (i__12378_13333 + (1));
seq__12374_13330 = G__13339;
chunk__12376_13331 = G__13340;
count__12377_13332 = G__13341;
i__12378_13333 = G__13342;
continue;
}
} else {
var temp__5823__auto___13343 = cljs.core.seq(seq__12374_13330);
if(temp__5823__auto___13343){
var seq__12374_13344__$1 = temp__5823__auto___13343;
if(cljs.core.chunked_seq_QMARK_(seq__12374_13344__$1)){
var c__5548__auto___13345 = cljs.core.chunk_first(seq__12374_13344__$1);
var G__13346 = cljs.core.chunk_rest(seq__12374_13344__$1);
var G__13347 = c__5548__auto___13345;
var G__13348 = cljs.core.count(c__5548__auto___13345);
var G__13349 = (0);
seq__12374_13330 = G__13346;
chunk__12376_13331 = G__13347;
count__12377_13332 = G__13348;
i__12378_13333 = G__13349;
continue;
} else {
var child_13351 = cljs.core.first(seq__12374_13344__$1);
if(cljs.core.truth_(child_13351)){
node.appendChild(child_13351);


var G__13352 = cljs.core.next(seq__12374_13344__$1);
var G__13353 = null;
var G__13354 = (0);
var G__13355 = (0);
seq__12374_13330 = G__13352;
chunk__12376_13331 = G__13353;
count__12377_13332 = G__13354;
i__12378_13333 = G__13355;
continue;
} else {
var G__13361 = cljs.core.next(seq__12374_13344__$1);
var G__13362 = null;
var G__13363 = (0);
var G__13364 = (0);
seq__12374_13330 = G__13361;
chunk__12376_13331 = G__13362;
count__12377_13332 = G__13363;
i__12378_13333 = G__13364;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_13329);
}
}


var G__13366 = seq__12344_13313;
var G__13367 = chunk__12346_13314;
var G__13368 = count__12347_13315;
var G__13369 = (i__12348_13316 + (1));
seq__12344_13313 = G__13366;
chunk__12346_13314 = G__13367;
count__12347_13315 = G__13368;
i__12348_13316 = G__13369;
continue;
} else {
var G__13370 = seq__12344_13313;
var G__13371 = chunk__12346_13314;
var G__13372 = count__12347_13315;
var G__13373 = (i__12348_13316 + (1));
seq__12344_13313 = G__13370;
chunk__12346_13314 = G__13371;
count__12347_13315 = G__13372;
i__12348_13316 = G__13373;
continue;
}
} else {
var temp__5823__auto___13374 = cljs.core.seq(seq__12344_13313);
if(temp__5823__auto___13374){
var seq__12344_13376__$1 = temp__5823__auto___13374;
if(cljs.core.chunked_seq_QMARK_(seq__12344_13376__$1)){
var c__5548__auto___13377 = cljs.core.chunk_first(seq__12344_13376__$1);
var G__13378 = cljs.core.chunk_rest(seq__12344_13376__$1);
var G__13379 = c__5548__auto___13377;
var G__13380 = cljs.core.count(c__5548__auto___13377);
var G__13381 = (0);
seq__12344_13313 = G__13378;
chunk__12346_13314 = G__13379;
count__12347_13315 = G__13380;
i__12348_13316 = G__13381;
continue;
} else {
var child_struct_13382 = cljs.core.first(seq__12344_13376__$1);
if((!((child_struct_13382 == null)))){
if(typeof child_struct_13382 === 'string'){
var text_13383 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_13383),child_struct_13382].join(''));
} else {
var children_13384 = shadow.dom.svg_node(child_struct_13382);
if(cljs.core.seq_QMARK_(children_13384)){
var seq__12432_13385 = cljs.core.seq(children_13384);
var chunk__12434_13386 = null;
var count__12435_13387 = (0);
var i__12436_13388 = (0);
while(true){
if((i__12436_13388 < count__12435_13387)){
var child_13389 = chunk__12434_13386.cljs$core$IIndexed$_nth$arity$2(null,i__12436_13388);
if(cljs.core.truth_(child_13389)){
node.appendChild(child_13389);


var G__13390 = seq__12432_13385;
var G__13391 = chunk__12434_13386;
var G__13392 = count__12435_13387;
var G__13393 = (i__12436_13388 + (1));
seq__12432_13385 = G__13390;
chunk__12434_13386 = G__13391;
count__12435_13387 = G__13392;
i__12436_13388 = G__13393;
continue;
} else {
var G__13398 = seq__12432_13385;
var G__13399 = chunk__12434_13386;
var G__13400 = count__12435_13387;
var G__13401 = (i__12436_13388 + (1));
seq__12432_13385 = G__13398;
chunk__12434_13386 = G__13399;
count__12435_13387 = G__13400;
i__12436_13388 = G__13401;
continue;
}
} else {
var temp__5823__auto___13403__$1 = cljs.core.seq(seq__12432_13385);
if(temp__5823__auto___13403__$1){
var seq__12432_13404__$1 = temp__5823__auto___13403__$1;
if(cljs.core.chunked_seq_QMARK_(seq__12432_13404__$1)){
var c__5548__auto___13405 = cljs.core.chunk_first(seq__12432_13404__$1);
var G__13406 = cljs.core.chunk_rest(seq__12432_13404__$1);
var G__13407 = c__5548__auto___13405;
var G__13408 = cljs.core.count(c__5548__auto___13405);
var G__13409 = (0);
seq__12432_13385 = G__13406;
chunk__12434_13386 = G__13407;
count__12435_13387 = G__13408;
i__12436_13388 = G__13409;
continue;
} else {
var child_13411 = cljs.core.first(seq__12432_13404__$1);
if(cljs.core.truth_(child_13411)){
node.appendChild(child_13411);


var G__13413 = cljs.core.next(seq__12432_13404__$1);
var G__13414 = null;
var G__13415 = (0);
var G__13416 = (0);
seq__12432_13385 = G__13413;
chunk__12434_13386 = G__13414;
count__12435_13387 = G__13415;
i__12436_13388 = G__13416;
continue;
} else {
var G__13417 = cljs.core.next(seq__12432_13404__$1);
var G__13418 = null;
var G__13419 = (0);
var G__13420 = (0);
seq__12432_13385 = G__13417;
chunk__12434_13386 = G__13418;
count__12435_13387 = G__13419;
i__12436_13388 = G__13420;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_13384);
}
}


var G__13422 = cljs.core.next(seq__12344_13376__$1);
var G__13423 = null;
var G__13424 = (0);
var G__13425 = (0);
seq__12344_13313 = G__13422;
chunk__12346_13314 = G__13423;
count__12347_13315 = G__13424;
i__12348_13316 = G__13425;
continue;
} else {
var G__13427 = cljs.core.next(seq__12344_13376__$1);
var G__13428 = null;
var G__13429 = (0);
var G__13430 = (0);
seq__12344_13313 = G__13427;
chunk__12346_13314 = G__13428;
count__12347_13315 = G__13429;
i__12348_13316 = G__13430;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5755__auto__ = [];
var len__5749__auto___13445 = arguments.length;
var i__5750__auto___13446 = (0);
while(true){
if((i__5750__auto___13446 < len__5749__auto___13445)){
args__5755__auto__.push((arguments[i__5750__auto___13446]));

var G__13447 = (i__5750__auto___13446 + (1));
i__5750__auto___13446 = G__13447;
continue;
} else {
}
break;
}

var argseq__5756__auto__ = ((((1) < args__5755__auto__.length))?(new cljs.core.IndexedSeq(args__5755__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5756__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq12520){
var G__12521 = cljs.core.first(seq12520);
var seq12520__$1 = cljs.core.next(seq12520);
var self__5734__auto__ = this;
return self__5734__auto__.cljs$core$IFn$_invoke$arity$variadic(G__12521,seq12520__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
