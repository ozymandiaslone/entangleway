goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14786 = (function (f,blockable,meta14787){
this.f = f;
this.blockable = blockable;
this.meta14787 = meta14787;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14786.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14788,meta14787__$1){
var self__ = this;
var _14788__$1 = this;
return (new cljs.core.async.t_cljs$core$async14786(self__.f,self__.blockable,meta14787__$1));
}));

(cljs.core.async.t_cljs$core$async14786.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14788){
var self__ = this;
var _14788__$1 = this;
return self__.meta14787;
}));

(cljs.core.async.t_cljs$core$async14786.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14786.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async14786.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async14786.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async14786.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta14787","meta14787",854640505,null)], null);
}));

(cljs.core.async.t_cljs$core$async14786.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14786.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14786");

(cljs.core.async.t_cljs$core$async14786.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async14786");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14786.
 */
cljs.core.async.__GT_t_cljs$core$async14786 = (function cljs$core$async$__GT_t_cljs$core$async14786(f,blockable,meta14787){
return (new cljs.core.async.t_cljs$core$async14786(f,blockable,meta14787));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__14779 = arguments.length;
switch (G__14779) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async14786(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__14837 = arguments.length;
switch (G__14837) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed, then return the value (or nil) forever. See chan for the
 *   semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__14844 = arguments.length;
switch (G__14844) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__14851 = arguments.length;
switch (G__14851) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_16889 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_16889) : fn1.call(null,val_16889));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_16889) : fn1.call(null,val_16889));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__14866 = arguments.length;
switch (G__14866) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5821__auto__)){
var ret = temp__5821__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5821__auto__)){
var retb = temp__5821__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5616__auto___16891 = n;
var x_16892 = (0);
while(true){
if((x_16892 < n__5616__auto___16891)){
(a[x_16892] = x_16892);

var G__16893 = (x_16892 + (1));
x_16892 = G__16893;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14870 = (function (flag,meta14871){
this.flag = flag;
this.meta14871 = meta14871;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14870.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14872,meta14871__$1){
var self__ = this;
var _14872__$1 = this;
return (new cljs.core.async.t_cljs$core$async14870(self__.flag,meta14871__$1));
}));

(cljs.core.async.t_cljs$core$async14870.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14872){
var self__ = this;
var _14872__$1 = this;
return self__.meta14871;
}));

(cljs.core.async.t_cljs$core$async14870.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14870.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async14870.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async14870.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async14870.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta14871","meta14871",-1443309796,null)], null);
}));

(cljs.core.async.t_cljs$core$async14870.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14870.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14870");

(cljs.core.async.t_cljs$core$async14870.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async14870");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14870.
 */
cljs.core.async.__GT_t_cljs$core$async14870 = (function cljs$core$async$__GT_t_cljs$core$async14870(flag,meta14871){
return (new cljs.core.async.t_cljs$core$async14870(flag,meta14871));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async14870(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async14882 = (function (flag,cb,meta14883){
this.flag = flag;
this.cb = cb;
this.meta14883 = meta14883;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async14882.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_14884,meta14883__$1){
var self__ = this;
var _14884__$1 = this;
return (new cljs.core.async.t_cljs$core$async14882(self__.flag,self__.cb,meta14883__$1));
}));

(cljs.core.async.t_cljs$core$async14882.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_14884){
var self__ = this;
var _14884__$1 = this;
return self__.meta14883;
}));

(cljs.core.async.t_cljs$core$async14882.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async14882.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async14882.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async14882.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async14882.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta14883","meta14883",-1885646254,null)], null);
}));

(cljs.core.async.t_cljs$core$async14882.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async14882.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async14882");

(cljs.core.async.t_cljs$core$async14882.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async14882");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async14882.
 */
cljs.core.async.__GT_t_cljs$core$async14882 = (function cljs$core$async$__GT_t_cljs$core$async14882(flag,cb,meta14883){
return (new cljs.core.async.t_cljs$core$async14882(flag,cb,meta14883));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async14882(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var ports__$1 = cljs.core.vec(ports);
var n = cljs.core.count(ports__$1);
var _ = (function (){var i = (0);
while(true){
if((i < n)){
var port_16894 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,i);
if(cljs.core.vector_QMARK_(port_16894)){
if((!(((port_16894.cljs$core$IFn$_invoke$arity$1 ? port_16894.cljs$core$IFn$_invoke$arity$1((1)) : port_16894.call(null,(1))) == null)))){
} else {
throw (new Error(["Assert failed: ","can't put nil on channel","\n","(some? (port 1))"].join('')));
}
} else {
}

var G__16895 = (i + (1));
i = G__16895;
continue;
} else {
return null;
}
break;
}
})();
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__14885_SHARP_){
var G__14899 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__14885_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__14899) : fret.call(null,G__14899));
});})(i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__14886_SHARP_){
var G__14901 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__14886_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__14901) : fret.call(null,G__14901));
});})(i,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5025__auto__ = wport;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return port;
}
})()], null));
} else {
var G__16896 = (i + (1));
i = G__16896;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5025__auto__ = ret;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5823__auto__ = (function (){var and__5023__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5023__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5023__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var got = temp__5823__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5755__auto__ = [];
var len__5749__auto___16897 = arguments.length;
var i__5750__auto___16898 = (0);
while(true){
if((i__5750__auto___16898 < len__5749__auto___16897)){
args__5755__auto__.push((arguments[i__5750__auto___16898]));

var G__16899 = (i__5750__auto___16898 + (1));
i__5750__auto___16898 = G__16899;
continue;
} else {
}
break;
}

var argseq__5756__auto__ = ((((1) < args__5755__auto__.length))?(new cljs.core.IndexedSeq(args__5755__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5756__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__14910){
var map__14911 = p__14910;
var map__14911__$1 = cljs.core.__destructure_map(map__14911);
var opts = map__14911__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq14905){
var G__14906 = cljs.core.first(seq14905);
var seq14905__$1 = cljs.core.next(seq14905);
var self__5734__auto__ = this;
return self__5734__auto__.cljs$core$IFn$_invoke$arity$variadic(G__14906,seq14905__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__14915 = arguments.length;
switch (G__14915) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__14688__auto___16901 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_14944){
var state_val_14946 = (state_14944[(1)]);
if((state_val_14946 === (7))){
var inst_14940 = (state_14944[(2)]);
var state_14944__$1 = state_14944;
var statearr_14949_16902 = state_14944__$1;
(statearr_14949_16902[(2)] = inst_14940);

(statearr_14949_16902[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14946 === (1))){
var state_14944__$1 = state_14944;
var statearr_14950_16903 = state_14944__$1;
(statearr_14950_16903[(2)] = null);

(statearr_14950_16903[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14946 === (4))){
var inst_14923 = (state_14944[(7)]);
var inst_14923__$1 = (state_14944[(2)]);
var inst_14924 = (inst_14923__$1 == null);
var state_14944__$1 = (function (){var statearr_14954 = state_14944;
(statearr_14954[(7)] = inst_14923__$1);

return statearr_14954;
})();
if(cljs.core.truth_(inst_14924)){
var statearr_14955_16904 = state_14944__$1;
(statearr_14955_16904[(1)] = (5));

} else {
var statearr_14956_16905 = state_14944__$1;
(statearr_14956_16905[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14946 === (13))){
var state_14944__$1 = state_14944;
var statearr_14957_16906 = state_14944__$1;
(statearr_14957_16906[(2)] = null);

(statearr_14957_16906[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14946 === (6))){
var inst_14923 = (state_14944[(7)]);
var state_14944__$1 = state_14944;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14944__$1,(11),to,inst_14923);
} else {
if((state_val_14946 === (3))){
var inst_14942 = (state_14944[(2)]);
var state_14944__$1 = state_14944;
return cljs.core.async.impl.ioc_helpers.return_chan(state_14944__$1,inst_14942);
} else {
if((state_val_14946 === (12))){
var state_14944__$1 = state_14944;
var statearr_14958_16907 = state_14944__$1;
(statearr_14958_16907[(2)] = null);

(statearr_14958_16907[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14946 === (2))){
var state_14944__$1 = state_14944;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_14944__$1,(4),from);
} else {
if((state_val_14946 === (11))){
var inst_14933 = (state_14944[(2)]);
var state_14944__$1 = state_14944;
if(cljs.core.truth_(inst_14933)){
var statearr_14959_16908 = state_14944__$1;
(statearr_14959_16908[(1)] = (12));

} else {
var statearr_14960_16909 = state_14944__$1;
(statearr_14960_16909[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14946 === (9))){
var state_14944__$1 = state_14944;
var statearr_14961_16910 = state_14944__$1;
(statearr_14961_16910[(2)] = null);

(statearr_14961_16910[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14946 === (5))){
var state_14944__$1 = state_14944;
if(cljs.core.truth_(close_QMARK_)){
var statearr_14962_16911 = state_14944__$1;
(statearr_14962_16911[(1)] = (8));

} else {
var statearr_14963_16912 = state_14944__$1;
(statearr_14963_16912[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14946 === (14))){
var inst_14938 = (state_14944[(2)]);
var state_14944__$1 = state_14944;
var statearr_14964_16913 = state_14944__$1;
(statearr_14964_16913[(2)] = inst_14938);

(statearr_14964_16913[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14946 === (10))){
var inst_14930 = (state_14944[(2)]);
var state_14944__$1 = state_14944;
var statearr_14965_16914 = state_14944__$1;
(statearr_14965_16914[(2)] = inst_14930);

(statearr_14965_16914[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_14946 === (8))){
var inst_14927 = cljs.core.async.close_BANG_(to);
var state_14944__$1 = state_14944;
var statearr_14966_16915 = state_14944__$1;
(statearr_14966_16915[(2)] = inst_14927);

(statearr_14966_16915[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14613__auto__ = null;
var cljs$core$async$state_machine__14613__auto____0 = (function (){
var statearr_14967 = [null,null,null,null,null,null,null,null];
(statearr_14967[(0)] = cljs$core$async$state_machine__14613__auto__);

(statearr_14967[(1)] = (1));

return statearr_14967;
});
var cljs$core$async$state_machine__14613__auto____1 = (function (state_14944){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_14944);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e14969){var ex__14616__auto__ = e14969;
var statearr_14970_16916 = state_14944;
(statearr_14970_16916[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_14944[(4)]))){
var statearr_14971_16917 = state_14944;
(statearr_14971_16917[(1)] = cljs.core.first((state_14944[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16918 = state_14944;
state_14944 = G__16918;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$state_machine__14613__auto__ = function(state_14944){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14613__auto____1.call(this,state_14944);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14613__auto____0;
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14613__auto____1;
return cljs$core$async$state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_14972 = f__14689__auto__();
(statearr_14972[(6)] = c__14688__auto___16901);

return statearr_14972;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__14979){
var vec__14980 = p__14979;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14980,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14980,(1),null);
var job = vec__14980;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__14688__auto___16919 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_14987){
var state_val_14988 = (state_14987[(1)]);
if((state_val_14988 === (1))){
var state_14987__$1 = state_14987;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_14987__$1,(2),res,v);
} else {
if((state_val_14988 === (2))){
var inst_14984 = (state_14987[(2)]);
var inst_14985 = cljs.core.async.close_BANG_(res);
var state_14987__$1 = (function (){var statearr_14989 = state_14987;
(statearr_14989[(7)] = inst_14984);

return statearr_14989;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_14987__$1,inst_14985);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0 = (function (){
var statearr_14992 = [null,null,null,null,null,null,null,null];
(statearr_14992[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__);

(statearr_14992[(1)] = (1));

return statearr_14992;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1 = (function (state_14987){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_14987);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e14993){var ex__14616__auto__ = e14993;
var statearr_14994_16920 = state_14987;
(statearr_14994_16920[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_14987[(4)]))){
var statearr_14995_16921 = state_14987;
(statearr_14995_16921[(1)] = cljs.core.first((state_14987[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16922 = state_14987;
state_14987 = G__16922;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__ = function(state_14987){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1.call(this,state_14987);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_14996 = f__14689__auto__();
(statearr_14996[(6)] = c__14688__auto___16919);

return statearr_14996;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__14997){
var vec__14998 = p__14997;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14998,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14998,(1),null);
var job = vec__14998;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5616__auto___16923 = n;
var __16924 = (0);
while(true){
if((__16924 < n__5616__auto___16923)){
var G__15002_16925 = type;
var G__15002_16926__$1 = (((G__15002_16925 instanceof cljs.core.Keyword))?G__15002_16925.fqn:null);
switch (G__15002_16926__$1) {
case "compute":
var c__14688__auto___16928 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__16924,c__14688__auto___16928,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async){
return (function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = ((function (__16924,c__14688__auto___16928,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async){
return (function (state_15015){
var state_val_15016 = (state_15015[(1)]);
if((state_val_15016 === (1))){
var state_15015__$1 = state_15015;
var statearr_15017_16929 = state_15015__$1;
(statearr_15017_16929[(2)] = null);

(statearr_15017_16929[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (2))){
var state_15015__$1 = state_15015;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15015__$1,(4),jobs);
} else {
if((state_val_15016 === (3))){
var inst_15013 = (state_15015[(2)]);
var state_15015__$1 = state_15015;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15015__$1,inst_15013);
} else {
if((state_val_15016 === (4))){
var inst_15005 = (state_15015[(2)]);
var inst_15006 = process__$1(inst_15005);
var state_15015__$1 = state_15015;
if(cljs.core.truth_(inst_15006)){
var statearr_15018_16930 = state_15015__$1;
(statearr_15018_16930[(1)] = (5));

} else {
var statearr_15019_16931 = state_15015__$1;
(statearr_15019_16931[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (5))){
var state_15015__$1 = state_15015;
var statearr_15020_16932 = state_15015__$1;
(statearr_15020_16932[(2)] = null);

(statearr_15020_16932[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (6))){
var state_15015__$1 = state_15015;
var statearr_15021_16933 = state_15015__$1;
(statearr_15021_16933[(2)] = null);

(statearr_15021_16933[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15016 === (7))){
var inst_15011 = (state_15015[(2)]);
var state_15015__$1 = state_15015;
var statearr_15023_16934 = state_15015__$1;
(statearr_15023_16934[(2)] = inst_15011);

(statearr_15023_16934[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__16924,c__14688__auto___16928,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async))
;
return ((function (__16924,switch__14612__auto__,c__14688__auto___16928,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0 = (function (){
var statearr_15025 = [null,null,null,null,null,null,null];
(statearr_15025[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__);

(statearr_15025[(1)] = (1));

return statearr_15025;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1 = (function (state_15015){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_15015);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e15026){var ex__14616__auto__ = e15026;
var statearr_15027_16935 = state_15015;
(statearr_15027_16935[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_15015[(4)]))){
var statearr_15028_16936 = state_15015;
(statearr_15028_16936[(1)] = cljs.core.first((state_15015[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16937 = state_15015;
state_15015 = G__16937;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__ = function(state_15015){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1.call(this,state_15015);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__;
})()
;})(__16924,switch__14612__auto__,c__14688__auto___16928,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async))
})();
var state__14690__auto__ = (function (){var statearr_15029 = f__14689__auto__();
(statearr_15029[(6)] = c__14688__auto___16928);

return statearr_15029;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
});})(__16924,c__14688__auto___16928,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async))
);


break;
case "async":
var c__14688__auto___16940 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__16924,c__14688__auto___16940,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async){
return (function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = ((function (__16924,c__14688__auto___16940,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async){
return (function (state_15042){
var state_val_15043 = (state_15042[(1)]);
if((state_val_15043 === (1))){
var state_15042__$1 = state_15042;
var statearr_15045_16941 = state_15042__$1;
(statearr_15045_16941[(2)] = null);

(statearr_15045_16941[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15043 === (2))){
var state_15042__$1 = state_15042;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15042__$1,(4),jobs);
} else {
if((state_val_15043 === (3))){
var inst_15040 = (state_15042[(2)]);
var state_15042__$1 = state_15042;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15042__$1,inst_15040);
} else {
if((state_val_15043 === (4))){
var inst_15032 = (state_15042[(2)]);
var inst_15033 = async(inst_15032);
var state_15042__$1 = state_15042;
if(cljs.core.truth_(inst_15033)){
var statearr_15047_16942 = state_15042__$1;
(statearr_15047_16942[(1)] = (5));

} else {
var statearr_15048_16943 = state_15042__$1;
(statearr_15048_16943[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15043 === (5))){
var state_15042__$1 = state_15042;
var statearr_15049_16944 = state_15042__$1;
(statearr_15049_16944[(2)] = null);

(statearr_15049_16944[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15043 === (6))){
var state_15042__$1 = state_15042;
var statearr_15050_16945 = state_15042__$1;
(statearr_15050_16945[(2)] = null);

(statearr_15050_16945[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15043 === (7))){
var inst_15038 = (state_15042[(2)]);
var state_15042__$1 = state_15042;
var statearr_15051_16946 = state_15042__$1;
(statearr_15051_16946[(2)] = inst_15038);

(statearr_15051_16946[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__16924,c__14688__auto___16940,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async))
;
return ((function (__16924,switch__14612__auto__,c__14688__auto___16940,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0 = (function (){
var statearr_15052 = [null,null,null,null,null,null,null];
(statearr_15052[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__);

(statearr_15052[(1)] = (1));

return statearr_15052;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1 = (function (state_15042){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_15042);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e15053){var ex__14616__auto__ = e15053;
var statearr_15054_16947 = state_15042;
(statearr_15054_16947[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_15042[(4)]))){
var statearr_15055_16948 = state_15042;
(statearr_15055_16948[(1)] = cljs.core.first((state_15042[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16949 = state_15042;
state_15042 = G__16949;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__ = function(state_15042){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1.call(this,state_15042);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__;
})()
;})(__16924,switch__14612__auto__,c__14688__auto___16940,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async))
})();
var state__14690__auto__ = (function (){var statearr_15056 = f__14689__auto__();
(statearr_15056[(6)] = c__14688__auto___16940);

return statearr_15056;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
});})(__16924,c__14688__auto___16940,G__15002_16925,G__15002_16926__$1,n__5616__auto___16923,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__15002_16926__$1)].join('')));

}

var G__16950 = (__16924 + (1));
__16924 = G__16950;
continue;
} else {
}
break;
}

var c__14688__auto___16951 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_15078){
var state_val_15079 = (state_15078[(1)]);
if((state_val_15079 === (7))){
var inst_15074 = (state_15078[(2)]);
var state_15078__$1 = state_15078;
var statearr_15080_16952 = state_15078__$1;
(statearr_15080_16952[(2)] = inst_15074);

(statearr_15080_16952[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15079 === (1))){
var state_15078__$1 = state_15078;
var statearr_15082_16953 = state_15078__$1;
(statearr_15082_16953[(2)] = null);

(statearr_15082_16953[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15079 === (4))){
var inst_15059 = (state_15078[(7)]);
var inst_15059__$1 = (state_15078[(2)]);
var inst_15060 = (inst_15059__$1 == null);
var state_15078__$1 = (function (){var statearr_15083 = state_15078;
(statearr_15083[(7)] = inst_15059__$1);

return statearr_15083;
})();
if(cljs.core.truth_(inst_15060)){
var statearr_15086_16954 = state_15078__$1;
(statearr_15086_16954[(1)] = (5));

} else {
var statearr_15087_16955 = state_15078__$1;
(statearr_15087_16955[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15079 === (6))){
var inst_15059 = (state_15078[(7)]);
var inst_15064 = (state_15078[(8)]);
var inst_15064__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_15065 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_15066 = [inst_15059,inst_15064__$1];
var inst_15067 = (new cljs.core.PersistentVector(null,2,(5),inst_15065,inst_15066,null));
var state_15078__$1 = (function (){var statearr_15091 = state_15078;
(statearr_15091[(8)] = inst_15064__$1);

return statearr_15091;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15078__$1,(8),jobs,inst_15067);
} else {
if((state_val_15079 === (3))){
var inst_15076 = (state_15078[(2)]);
var state_15078__$1 = state_15078;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15078__$1,inst_15076);
} else {
if((state_val_15079 === (2))){
var state_15078__$1 = state_15078;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15078__$1,(4),from);
} else {
if((state_val_15079 === (9))){
var inst_15071 = (state_15078[(2)]);
var state_15078__$1 = (function (){var statearr_15092 = state_15078;
(statearr_15092[(9)] = inst_15071);

return statearr_15092;
})();
var statearr_15093_16956 = state_15078__$1;
(statearr_15093_16956[(2)] = null);

(statearr_15093_16956[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15079 === (5))){
var inst_15062 = cljs.core.async.close_BANG_(jobs);
var state_15078__$1 = state_15078;
var statearr_15094_16957 = state_15078__$1;
(statearr_15094_16957[(2)] = inst_15062);

(statearr_15094_16957[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15079 === (8))){
var inst_15064 = (state_15078[(8)]);
var inst_15069 = (state_15078[(2)]);
var state_15078__$1 = (function (){var statearr_15097 = state_15078;
(statearr_15097[(10)] = inst_15069);

return statearr_15097;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15078__$1,(9),results,inst_15064);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0 = (function (){
var statearr_15098 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_15098[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__);

(statearr_15098[(1)] = (1));

return statearr_15098;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1 = (function (state_15078){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_15078);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e15099){var ex__14616__auto__ = e15099;
var statearr_15100_16958 = state_15078;
(statearr_15100_16958[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_15078[(4)]))){
var statearr_15101_16959 = state_15078;
(statearr_15101_16959[(1)] = cljs.core.first((state_15078[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16960 = state_15078;
state_15078 = G__16960;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__ = function(state_15078){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1.call(this,state_15078);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_15102 = f__14689__auto__();
(statearr_15102[(6)] = c__14688__auto___16951);

return statearr_15102;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


var c__14688__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_15141){
var state_val_15142 = (state_15141[(1)]);
if((state_val_15142 === (7))){
var inst_15136 = (state_15141[(2)]);
var state_15141__$1 = state_15141;
var statearr_15143_16961 = state_15141__$1;
(statearr_15143_16961[(2)] = inst_15136);

(statearr_15143_16961[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (20))){
var state_15141__$1 = state_15141;
var statearr_15144_16962 = state_15141__$1;
(statearr_15144_16962[(2)] = null);

(statearr_15144_16962[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (1))){
var state_15141__$1 = state_15141;
var statearr_15145_16963 = state_15141__$1;
(statearr_15145_16963[(2)] = null);

(statearr_15145_16963[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (4))){
var inst_15105 = (state_15141[(7)]);
var inst_15105__$1 = (state_15141[(2)]);
var inst_15106 = (inst_15105__$1 == null);
var state_15141__$1 = (function (){var statearr_15146 = state_15141;
(statearr_15146[(7)] = inst_15105__$1);

return statearr_15146;
})();
if(cljs.core.truth_(inst_15106)){
var statearr_15147_16964 = state_15141__$1;
(statearr_15147_16964[(1)] = (5));

} else {
var statearr_15148_16965 = state_15141__$1;
(statearr_15148_16965[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (15))){
var inst_15118 = (state_15141[(8)]);
var state_15141__$1 = state_15141;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15141__$1,(18),to,inst_15118);
} else {
if((state_val_15142 === (21))){
var inst_15131 = (state_15141[(2)]);
var state_15141__$1 = state_15141;
var statearr_15149_16966 = state_15141__$1;
(statearr_15149_16966[(2)] = inst_15131);

(statearr_15149_16966[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (13))){
var inst_15133 = (state_15141[(2)]);
var state_15141__$1 = (function (){var statearr_15150 = state_15141;
(statearr_15150[(9)] = inst_15133);

return statearr_15150;
})();
var statearr_15151_16967 = state_15141__$1;
(statearr_15151_16967[(2)] = null);

(statearr_15151_16967[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (6))){
var inst_15105 = (state_15141[(7)]);
var state_15141__$1 = state_15141;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15141__$1,(11),inst_15105);
} else {
if((state_val_15142 === (17))){
var inst_15126 = (state_15141[(2)]);
var state_15141__$1 = state_15141;
if(cljs.core.truth_(inst_15126)){
var statearr_15152_16968 = state_15141__$1;
(statearr_15152_16968[(1)] = (19));

} else {
var statearr_15153_16969 = state_15141__$1;
(statearr_15153_16969[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (3))){
var inst_15138 = (state_15141[(2)]);
var state_15141__$1 = state_15141;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15141__$1,inst_15138);
} else {
if((state_val_15142 === (12))){
var inst_15115 = (state_15141[(10)]);
var state_15141__$1 = state_15141;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15141__$1,(14),inst_15115);
} else {
if((state_val_15142 === (2))){
var state_15141__$1 = state_15141;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15141__$1,(4),results);
} else {
if((state_val_15142 === (19))){
var state_15141__$1 = state_15141;
var statearr_15155_16970 = state_15141__$1;
(statearr_15155_16970[(2)] = null);

(statearr_15155_16970[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (11))){
var inst_15115 = (state_15141[(2)]);
var state_15141__$1 = (function (){var statearr_15159 = state_15141;
(statearr_15159[(10)] = inst_15115);

return statearr_15159;
})();
var statearr_15160_16971 = state_15141__$1;
(statearr_15160_16971[(2)] = null);

(statearr_15160_16971[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (9))){
var state_15141__$1 = state_15141;
var statearr_15162_16972 = state_15141__$1;
(statearr_15162_16972[(2)] = null);

(statearr_15162_16972[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (5))){
var state_15141__$1 = state_15141;
if(cljs.core.truth_(close_QMARK_)){
var statearr_15163_16974 = state_15141__$1;
(statearr_15163_16974[(1)] = (8));

} else {
var statearr_15164_16975 = state_15141__$1;
(statearr_15164_16975[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (14))){
var inst_15118 = (state_15141[(8)]);
var inst_15120 = (state_15141[(11)]);
var inst_15118__$1 = (state_15141[(2)]);
var inst_15119 = (inst_15118__$1 == null);
var inst_15120__$1 = cljs.core.not(inst_15119);
var state_15141__$1 = (function (){var statearr_15167 = state_15141;
(statearr_15167[(8)] = inst_15118__$1);

(statearr_15167[(11)] = inst_15120__$1);

return statearr_15167;
})();
if(inst_15120__$1){
var statearr_15168_16976 = state_15141__$1;
(statearr_15168_16976[(1)] = (15));

} else {
var statearr_15169_16977 = state_15141__$1;
(statearr_15169_16977[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (16))){
var inst_15120 = (state_15141[(11)]);
var state_15141__$1 = state_15141;
var statearr_15171_16978 = state_15141__$1;
(statearr_15171_16978[(2)] = inst_15120);

(statearr_15171_16978[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (10))){
var inst_15112 = (state_15141[(2)]);
var state_15141__$1 = state_15141;
var statearr_15173_16979 = state_15141__$1;
(statearr_15173_16979[(2)] = inst_15112);

(statearr_15173_16979[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (18))){
var inst_15123 = (state_15141[(2)]);
var state_15141__$1 = state_15141;
var statearr_15175_16980 = state_15141__$1;
(statearr_15175_16980[(2)] = inst_15123);

(statearr_15175_16980[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15142 === (8))){
var inst_15109 = cljs.core.async.close_BANG_(to);
var state_15141__$1 = state_15141;
var statearr_15176_16981 = state_15141__$1;
(statearr_15176_16981[(2)] = inst_15109);

(statearr_15176_16981[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0 = (function (){
var statearr_15177 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15177[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__);

(statearr_15177[(1)] = (1));

return statearr_15177;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1 = (function (state_15141){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_15141);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e15178){var ex__14616__auto__ = e15178;
var statearr_15179_16982 = state_15141;
(statearr_15179_16982[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_15141[(4)]))){
var statearr_15180_16983 = state_15141;
(statearr_15180_16983[(1)] = cljs.core.first((state_15141[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__16984 = state_15141;
state_15141 = G__16984;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__ = function(state_15141){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1.call(this,state_15141);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14613__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_15181 = f__14689__auto__();
(statearr_15181[(6)] = c__14688__auto__);

return statearr_15181;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));

return c__14688__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__15183 = arguments.length;
switch (G__15183) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__15186 = arguments.length;
switch (G__15186) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__15190 = arguments.length;
switch (G__15190) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__14688__auto___16989 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_15216){
var state_val_15217 = (state_15216[(1)]);
if((state_val_15217 === (7))){
var inst_15212 = (state_15216[(2)]);
var state_15216__$1 = state_15216;
var statearr_15218_16990 = state_15216__$1;
(statearr_15218_16990[(2)] = inst_15212);

(statearr_15218_16990[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15217 === (1))){
var state_15216__$1 = state_15216;
var statearr_15219_16991 = state_15216__$1;
(statearr_15219_16991[(2)] = null);

(statearr_15219_16991[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15217 === (4))){
var inst_15193 = (state_15216[(7)]);
var inst_15193__$1 = (state_15216[(2)]);
var inst_15194 = (inst_15193__$1 == null);
var state_15216__$1 = (function (){var statearr_15220 = state_15216;
(statearr_15220[(7)] = inst_15193__$1);

return statearr_15220;
})();
if(cljs.core.truth_(inst_15194)){
var statearr_15221_16992 = state_15216__$1;
(statearr_15221_16992[(1)] = (5));

} else {
var statearr_15222_16994 = state_15216__$1;
(statearr_15222_16994[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15217 === (13))){
var state_15216__$1 = state_15216;
var statearr_15223_16995 = state_15216__$1;
(statearr_15223_16995[(2)] = null);

(statearr_15223_16995[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15217 === (6))){
var inst_15193 = (state_15216[(7)]);
var inst_15199 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_15193) : p.call(null,inst_15193));
var state_15216__$1 = state_15216;
if(cljs.core.truth_(inst_15199)){
var statearr_15224_16996 = state_15216__$1;
(statearr_15224_16996[(1)] = (9));

} else {
var statearr_15225_16997 = state_15216__$1;
(statearr_15225_16997[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15217 === (3))){
var inst_15214 = (state_15216[(2)]);
var state_15216__$1 = state_15216;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15216__$1,inst_15214);
} else {
if((state_val_15217 === (12))){
var state_15216__$1 = state_15216;
var statearr_15226_16998 = state_15216__$1;
(statearr_15226_16998[(2)] = null);

(statearr_15226_16998[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15217 === (2))){
var state_15216__$1 = state_15216;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15216__$1,(4),ch);
} else {
if((state_val_15217 === (11))){
var inst_15193 = (state_15216[(7)]);
var inst_15203 = (state_15216[(2)]);
var state_15216__$1 = state_15216;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15216__$1,(8),inst_15203,inst_15193);
} else {
if((state_val_15217 === (9))){
var state_15216__$1 = state_15216;
var statearr_15227_16999 = state_15216__$1;
(statearr_15227_16999[(2)] = tc);

(statearr_15227_16999[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15217 === (5))){
var inst_15196 = cljs.core.async.close_BANG_(tc);
var inst_15197 = cljs.core.async.close_BANG_(fc);
var state_15216__$1 = (function (){var statearr_15228 = state_15216;
(statearr_15228[(8)] = inst_15196);

return statearr_15228;
})();
var statearr_15229_17000 = state_15216__$1;
(statearr_15229_17000[(2)] = inst_15197);

(statearr_15229_17000[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15217 === (14))){
var inst_15210 = (state_15216[(2)]);
var state_15216__$1 = state_15216;
var statearr_15230_17001 = state_15216__$1;
(statearr_15230_17001[(2)] = inst_15210);

(statearr_15230_17001[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15217 === (10))){
var state_15216__$1 = state_15216;
var statearr_15231_17002 = state_15216__$1;
(statearr_15231_17002[(2)] = fc);

(statearr_15231_17002[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15217 === (8))){
var inst_15205 = (state_15216[(2)]);
var state_15216__$1 = state_15216;
if(cljs.core.truth_(inst_15205)){
var statearr_15236_17003 = state_15216__$1;
(statearr_15236_17003[(1)] = (12));

} else {
var statearr_15237_17004 = state_15216__$1;
(statearr_15237_17004[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14613__auto__ = null;
var cljs$core$async$state_machine__14613__auto____0 = (function (){
var statearr_15238 = [null,null,null,null,null,null,null,null,null];
(statearr_15238[(0)] = cljs$core$async$state_machine__14613__auto__);

(statearr_15238[(1)] = (1));

return statearr_15238;
});
var cljs$core$async$state_machine__14613__auto____1 = (function (state_15216){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_15216);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e15243){var ex__14616__auto__ = e15243;
var statearr_15248_17005 = state_15216;
(statearr_15248_17005[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_15216[(4)]))){
var statearr_15249_17006 = state_15216;
(statearr_15249_17006[(1)] = cljs.core.first((state_15216[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17007 = state_15216;
state_15216 = G__17007;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$state_machine__14613__auto__ = function(state_15216){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14613__auto____1.call(this,state_15216);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14613__auto____0;
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14613__auto____1;
return cljs$core$async$state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_15250 = f__14689__auto__();
(statearr_15250[(6)] = c__14688__auto___16989);

return statearr_15250;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__14688__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_15274){
var state_val_15275 = (state_15274[(1)]);
if((state_val_15275 === (7))){
var inst_15270 = (state_15274[(2)]);
var state_15274__$1 = state_15274;
var statearr_15276_17008 = state_15274__$1;
(statearr_15276_17008[(2)] = inst_15270);

(statearr_15276_17008[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15275 === (1))){
var inst_15251 = init;
var inst_15252 = inst_15251;
var state_15274__$1 = (function (){var statearr_15277 = state_15274;
(statearr_15277[(7)] = inst_15252);

return statearr_15277;
})();
var statearr_15278_17009 = state_15274__$1;
(statearr_15278_17009[(2)] = null);

(statearr_15278_17009[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15275 === (4))){
var inst_15255 = (state_15274[(8)]);
var inst_15255__$1 = (state_15274[(2)]);
var inst_15256 = (inst_15255__$1 == null);
var state_15274__$1 = (function (){var statearr_15279 = state_15274;
(statearr_15279[(8)] = inst_15255__$1);

return statearr_15279;
})();
if(cljs.core.truth_(inst_15256)){
var statearr_15280_17010 = state_15274__$1;
(statearr_15280_17010[(1)] = (5));

} else {
var statearr_15281_17011 = state_15274__$1;
(statearr_15281_17011[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15275 === (6))){
var inst_15252 = (state_15274[(7)]);
var inst_15255 = (state_15274[(8)]);
var inst_15259 = (state_15274[(9)]);
var inst_15259__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_15252,inst_15255) : f.call(null,inst_15252,inst_15255));
var inst_15262 = cljs.core.reduced_QMARK_(inst_15259__$1);
var state_15274__$1 = (function (){var statearr_15282 = state_15274;
(statearr_15282[(9)] = inst_15259__$1);

return statearr_15282;
})();
if(inst_15262){
var statearr_15283_17012 = state_15274__$1;
(statearr_15283_17012[(1)] = (8));

} else {
var statearr_15284_17013 = state_15274__$1;
(statearr_15284_17013[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15275 === (3))){
var inst_15272 = (state_15274[(2)]);
var state_15274__$1 = state_15274;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15274__$1,inst_15272);
} else {
if((state_val_15275 === (2))){
var state_15274__$1 = state_15274;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15274__$1,(4),ch);
} else {
if((state_val_15275 === (9))){
var inst_15259 = (state_15274[(9)]);
var inst_15252 = inst_15259;
var state_15274__$1 = (function (){var statearr_15286 = state_15274;
(statearr_15286[(7)] = inst_15252);

return statearr_15286;
})();
var statearr_15287_17014 = state_15274__$1;
(statearr_15287_17014[(2)] = null);

(statearr_15287_17014[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15275 === (5))){
var inst_15252 = (state_15274[(7)]);
var state_15274__$1 = state_15274;
var statearr_15288_17015 = state_15274__$1;
(statearr_15288_17015[(2)] = inst_15252);

(statearr_15288_17015[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15275 === (10))){
var inst_15268 = (state_15274[(2)]);
var state_15274__$1 = state_15274;
var statearr_15289_17016 = state_15274__$1;
(statearr_15289_17016[(2)] = inst_15268);

(statearr_15289_17016[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15275 === (8))){
var inst_15259 = (state_15274[(9)]);
var inst_15264 = cljs.core.deref(inst_15259);
var state_15274__$1 = state_15274;
var statearr_15290_17017 = state_15274__$1;
(statearr_15290_17017[(2)] = inst_15264);

(statearr_15290_17017[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__14613__auto__ = null;
var cljs$core$async$reduce_$_state_machine__14613__auto____0 = (function (){
var statearr_15291 = [null,null,null,null,null,null,null,null,null,null];
(statearr_15291[(0)] = cljs$core$async$reduce_$_state_machine__14613__auto__);

(statearr_15291[(1)] = (1));

return statearr_15291;
});
var cljs$core$async$reduce_$_state_machine__14613__auto____1 = (function (state_15274){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_15274);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e15292){var ex__14616__auto__ = e15292;
var statearr_15293_17018 = state_15274;
(statearr_15293_17018[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_15274[(4)]))){
var statearr_15294_17019 = state_15274;
(statearr_15294_17019[(1)] = cljs.core.first((state_15274[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17020 = state_15274;
state_15274 = G__17020;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__14613__auto__ = function(state_15274){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__14613__auto____1.call(this,state_15274);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__14613__auto____0;
cljs$core$async$reduce_$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__14613__auto____1;
return cljs$core$async$reduce_$_state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_15295 = f__14689__auto__();
(statearr_15295[(6)] = c__14688__auto__);

return statearr_15295;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));

return c__14688__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__14688__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_15305){
var state_val_15306 = (state_15305[(1)]);
if((state_val_15306 === (1))){
var inst_15298 = cljs.core.async.reduce(f__$1,init,ch);
var state_15305__$1 = state_15305;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15305__$1,(2),inst_15298);
} else {
if((state_val_15306 === (2))){
var inst_15300 = (state_15305[(2)]);
var inst_15303 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_15300) : f__$1.call(null,inst_15300));
var state_15305__$1 = state_15305;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15305__$1,inst_15303);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__14613__auto__ = null;
var cljs$core$async$transduce_$_state_machine__14613__auto____0 = (function (){
var statearr_15307 = [null,null,null,null,null,null,null];
(statearr_15307[(0)] = cljs$core$async$transduce_$_state_machine__14613__auto__);

(statearr_15307[(1)] = (1));

return statearr_15307;
});
var cljs$core$async$transduce_$_state_machine__14613__auto____1 = (function (state_15305){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_15305);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e15308){var ex__14616__auto__ = e15308;
var statearr_15309_17022 = state_15305;
(statearr_15309_17022[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_15305[(4)]))){
var statearr_15310_17023 = state_15305;
(statearr_15310_17023[(1)] = cljs.core.first((state_15305[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17024 = state_15305;
state_15305 = G__17024;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__14613__auto__ = function(state_15305){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__14613__auto____1.call(this,state_15305);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__14613__auto____0;
cljs$core$async$transduce_$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__14613__auto____1;
return cljs$core$async$transduce_$_state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_15311 = f__14689__auto__();
(statearr_15311[(6)] = c__14688__auto__);

return statearr_15311;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));

return c__14688__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__15313 = arguments.length;
switch (G__15313) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__14688__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_15340){
var state_val_15341 = (state_15340[(1)]);
if((state_val_15341 === (7))){
var inst_15322 = (state_15340[(2)]);
var state_15340__$1 = state_15340;
var statearr_15343_17026 = state_15340__$1;
(statearr_15343_17026[(2)] = inst_15322);

(statearr_15343_17026[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15341 === (1))){
var inst_15316 = cljs.core.seq(coll);
var inst_15317 = inst_15316;
var state_15340__$1 = (function (){var statearr_15344 = state_15340;
(statearr_15344[(7)] = inst_15317);

return statearr_15344;
})();
var statearr_15345_17027 = state_15340__$1;
(statearr_15345_17027[(2)] = null);

(statearr_15345_17027[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15341 === (4))){
var inst_15317 = (state_15340[(7)]);
var inst_15320 = cljs.core.first(inst_15317);
var state_15340__$1 = state_15340;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15340__$1,(7),ch,inst_15320);
} else {
if((state_val_15341 === (13))){
var inst_15334 = (state_15340[(2)]);
var state_15340__$1 = state_15340;
var statearr_15346_17028 = state_15340__$1;
(statearr_15346_17028[(2)] = inst_15334);

(statearr_15346_17028[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15341 === (6))){
var inst_15325 = (state_15340[(2)]);
var state_15340__$1 = state_15340;
if(cljs.core.truth_(inst_15325)){
var statearr_15347_17030 = state_15340__$1;
(statearr_15347_17030[(1)] = (8));

} else {
var statearr_15348_17031 = state_15340__$1;
(statearr_15348_17031[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15341 === (3))){
var inst_15338 = (state_15340[(2)]);
var state_15340__$1 = state_15340;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15340__$1,inst_15338);
} else {
if((state_val_15341 === (12))){
var state_15340__$1 = state_15340;
var statearr_15349_17033 = state_15340__$1;
(statearr_15349_17033[(2)] = null);

(statearr_15349_17033[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15341 === (2))){
var inst_15317 = (state_15340[(7)]);
var state_15340__$1 = state_15340;
if(cljs.core.truth_(inst_15317)){
var statearr_15350_17034 = state_15340__$1;
(statearr_15350_17034[(1)] = (4));

} else {
var statearr_15351_17035 = state_15340__$1;
(statearr_15351_17035[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15341 === (11))){
var inst_15331 = cljs.core.async.close_BANG_(ch);
var state_15340__$1 = state_15340;
var statearr_15352_17036 = state_15340__$1;
(statearr_15352_17036[(2)] = inst_15331);

(statearr_15352_17036[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15341 === (9))){
var state_15340__$1 = state_15340;
if(cljs.core.truth_(close_QMARK_)){
var statearr_15354_17037 = state_15340__$1;
(statearr_15354_17037[(1)] = (11));

} else {
var statearr_15358_17038 = state_15340__$1;
(statearr_15358_17038[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15341 === (5))){
var inst_15317 = (state_15340[(7)]);
var state_15340__$1 = state_15340;
var statearr_15364_17039 = state_15340__$1;
(statearr_15364_17039[(2)] = inst_15317);

(statearr_15364_17039[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15341 === (10))){
var inst_15336 = (state_15340[(2)]);
var state_15340__$1 = state_15340;
var statearr_15366_17040 = state_15340__$1;
(statearr_15366_17040[(2)] = inst_15336);

(statearr_15366_17040[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15341 === (8))){
var inst_15317 = (state_15340[(7)]);
var inst_15327 = cljs.core.next(inst_15317);
var inst_15317__$1 = inst_15327;
var state_15340__$1 = (function (){var statearr_15368 = state_15340;
(statearr_15368[(7)] = inst_15317__$1);

return statearr_15368;
})();
var statearr_15369_17041 = state_15340__$1;
(statearr_15369_17041[(2)] = null);

(statearr_15369_17041[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14613__auto__ = null;
var cljs$core$async$state_machine__14613__auto____0 = (function (){
var statearr_15372 = [null,null,null,null,null,null,null,null];
(statearr_15372[(0)] = cljs$core$async$state_machine__14613__auto__);

(statearr_15372[(1)] = (1));

return statearr_15372;
});
var cljs$core$async$state_machine__14613__auto____1 = (function (state_15340){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_15340);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e15373){var ex__14616__auto__ = e15373;
var statearr_15374_17042 = state_15340;
(statearr_15374_17042[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_15340[(4)]))){
var statearr_15375_17043 = state_15340;
(statearr_15375_17043[(1)] = cljs.core.first((state_15340[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17044 = state_15340;
state_15340 = G__17044;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$state_machine__14613__auto__ = function(state_15340){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14613__auto____1.call(this,state_15340);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14613__auto____0;
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14613__auto____1;
return cljs$core$async$state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_15376 = f__14689__auto__();
(statearr_15376[(6)] = c__14688__auto__);

return statearr_15376;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));

return c__14688__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__15383 = arguments.length;
switch (G__15383) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_17047 = (function (_){
var x__5373__auto__ = (((_ == null))?null:_);
var m__5374__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5374__auto__.call(null,_));
} else {
var m__5372__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5372__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_17047(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_17048 = (function (m,ch,close_QMARK_){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5374__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5372__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5372__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_17048(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_17049 = (function (m,ch){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5374__auto__.call(null,m,ch));
} else {
var m__5372__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5372__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_17049(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_17050 = (function (m){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5374__auto__.call(null,m));
} else {
var m__5372__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5372__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_17050(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15404 = (function (ch,cs,meta15405){
this.ch = ch;
this.cs = cs;
this.meta15405 = meta15405;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15404.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15406,meta15405__$1){
var self__ = this;
var _15406__$1 = this;
return (new cljs.core.async.t_cljs$core$async15404(self__.ch,self__.cs,meta15405__$1));
}));

(cljs.core.async.t_cljs$core$async15404.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15406){
var self__ = this;
var _15406__$1 = this;
return self__.meta15405;
}));

(cljs.core.async.t_cljs$core$async15404.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15404.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async15404.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15404.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async15404.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async15404.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async15404.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta15405","meta15405",1020322081,null)], null);
}));

(cljs.core.async.t_cljs$core$async15404.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15404.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15404");

(cljs.core.async.t_cljs$core$async15404.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async15404");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15404.
 */
cljs.core.async.__GT_t_cljs$core$async15404 = (function cljs$core$async$__GT_t_cljs$core$async15404(ch,cs,meta15405){
return (new cljs.core.async.t_cljs$core$async15404(ch,cs,meta15405));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async15404(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__14688__auto___17053 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_15559){
var state_val_15562 = (state_15559[(1)]);
if((state_val_15562 === (7))){
var inst_15553 = (state_15559[(2)]);
var state_15559__$1 = state_15559;
var statearr_15563_17054 = state_15559__$1;
(statearr_15563_17054[(2)] = inst_15553);

(statearr_15563_17054[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (20))){
var inst_15446 = (state_15559[(7)]);
var inst_15464 = cljs.core.first(inst_15446);
var inst_15465 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_15464,(0),null);
var inst_15466 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_15464,(1),null);
var state_15559__$1 = (function (){var statearr_15564 = state_15559;
(statearr_15564[(8)] = inst_15465);

return statearr_15564;
})();
if(cljs.core.truth_(inst_15466)){
var statearr_15565_17056 = state_15559__$1;
(statearr_15565_17056[(1)] = (22));

} else {
var statearr_15566_17057 = state_15559__$1;
(statearr_15566_17057[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (27))){
var inst_15494 = (state_15559[(9)]);
var inst_15496 = (state_15559[(10)]);
var inst_15501 = (state_15559[(11)]);
var inst_15415 = (state_15559[(12)]);
var inst_15501__$1 = cljs.core._nth(inst_15494,inst_15496);
var inst_15502 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_15501__$1,inst_15415,done);
var state_15559__$1 = (function (){var statearr_15567 = state_15559;
(statearr_15567[(11)] = inst_15501__$1);

return statearr_15567;
})();
if(cljs.core.truth_(inst_15502)){
var statearr_15569_17058 = state_15559__$1;
(statearr_15569_17058[(1)] = (30));

} else {
var statearr_15570_17059 = state_15559__$1;
(statearr_15570_17059[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (1))){
var state_15559__$1 = state_15559;
var statearr_15571_17060 = state_15559__$1;
(statearr_15571_17060[(2)] = null);

(statearr_15571_17060[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (24))){
var inst_15446 = (state_15559[(7)]);
var inst_15471 = (state_15559[(2)]);
var inst_15472 = cljs.core.next(inst_15446);
var inst_15424 = inst_15472;
var inst_15425 = null;
var inst_15426 = (0);
var inst_15427 = (0);
var state_15559__$1 = (function (){var statearr_15572 = state_15559;
(statearr_15572[(13)] = inst_15471);

(statearr_15572[(14)] = inst_15424);

(statearr_15572[(15)] = inst_15425);

(statearr_15572[(16)] = inst_15426);

(statearr_15572[(17)] = inst_15427);

return statearr_15572;
})();
var statearr_15573_17061 = state_15559__$1;
(statearr_15573_17061[(2)] = null);

(statearr_15573_17061[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (39))){
var state_15559__$1 = state_15559;
var statearr_15577_17062 = state_15559__$1;
(statearr_15577_17062[(2)] = null);

(statearr_15577_17062[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (4))){
var inst_15415 = (state_15559[(12)]);
var inst_15415__$1 = (state_15559[(2)]);
var inst_15416 = (inst_15415__$1 == null);
var state_15559__$1 = (function (){var statearr_15578 = state_15559;
(statearr_15578[(12)] = inst_15415__$1);

return statearr_15578;
})();
if(cljs.core.truth_(inst_15416)){
var statearr_15579_17063 = state_15559__$1;
(statearr_15579_17063[(1)] = (5));

} else {
var statearr_15580_17064 = state_15559__$1;
(statearr_15580_17064[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (15))){
var inst_15427 = (state_15559[(17)]);
var inst_15424 = (state_15559[(14)]);
var inst_15425 = (state_15559[(15)]);
var inst_15426 = (state_15559[(16)]);
var inst_15442 = (state_15559[(2)]);
var inst_15443 = (inst_15427 + (1));
var tmp15574 = inst_15426;
var tmp15575 = inst_15425;
var tmp15576 = inst_15424;
var inst_15424__$1 = tmp15576;
var inst_15425__$1 = tmp15575;
var inst_15426__$1 = tmp15574;
var inst_15427__$1 = inst_15443;
var state_15559__$1 = (function (){var statearr_15581 = state_15559;
(statearr_15581[(18)] = inst_15442);

(statearr_15581[(14)] = inst_15424__$1);

(statearr_15581[(15)] = inst_15425__$1);

(statearr_15581[(16)] = inst_15426__$1);

(statearr_15581[(17)] = inst_15427__$1);

return statearr_15581;
})();
var statearr_15582_17067 = state_15559__$1;
(statearr_15582_17067[(2)] = null);

(statearr_15582_17067[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (21))){
var inst_15475 = (state_15559[(2)]);
var state_15559__$1 = state_15559;
var statearr_15586_17068 = state_15559__$1;
(statearr_15586_17068[(2)] = inst_15475);

(statearr_15586_17068[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (31))){
var inst_15501 = (state_15559[(11)]);
var inst_15505 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_15501);
var state_15559__$1 = state_15559;
var statearr_15588_17069 = state_15559__$1;
(statearr_15588_17069[(2)] = inst_15505);

(statearr_15588_17069[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (32))){
var inst_15496 = (state_15559[(10)]);
var inst_15493 = (state_15559[(19)]);
var inst_15494 = (state_15559[(9)]);
var inst_15495 = (state_15559[(20)]);
var inst_15507 = (state_15559[(2)]);
var inst_15508 = (inst_15496 + (1));
var tmp15583 = inst_15495;
var tmp15584 = inst_15493;
var tmp15585 = inst_15494;
var inst_15493__$1 = tmp15584;
var inst_15494__$1 = tmp15585;
var inst_15495__$1 = tmp15583;
var inst_15496__$1 = inst_15508;
var state_15559__$1 = (function (){var statearr_15589 = state_15559;
(statearr_15589[(21)] = inst_15507);

(statearr_15589[(19)] = inst_15493__$1);

(statearr_15589[(9)] = inst_15494__$1);

(statearr_15589[(20)] = inst_15495__$1);

(statearr_15589[(10)] = inst_15496__$1);

return statearr_15589;
})();
var statearr_15590_17070 = state_15559__$1;
(statearr_15590_17070[(2)] = null);

(statearr_15590_17070[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (40))){
var inst_15526 = (state_15559[(22)]);
var inst_15530 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_15526);
var state_15559__$1 = state_15559;
var statearr_15592_17071 = state_15559__$1;
(statearr_15592_17071[(2)] = inst_15530);

(statearr_15592_17071[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (33))){
var inst_15511 = (state_15559[(23)]);
var inst_15513 = cljs.core.chunked_seq_QMARK_(inst_15511);
var state_15559__$1 = state_15559;
if(inst_15513){
var statearr_15594_17072 = state_15559__$1;
(statearr_15594_17072[(1)] = (36));

} else {
var statearr_15595_17073 = state_15559__$1;
(statearr_15595_17073[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (13))){
var inst_15436 = (state_15559[(24)]);
var inst_15439 = cljs.core.async.close_BANG_(inst_15436);
var state_15559__$1 = state_15559;
var statearr_15596_17074 = state_15559__$1;
(statearr_15596_17074[(2)] = inst_15439);

(statearr_15596_17074[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (22))){
var inst_15465 = (state_15559[(8)]);
var inst_15468 = cljs.core.async.close_BANG_(inst_15465);
var state_15559__$1 = state_15559;
var statearr_15597_17075 = state_15559__$1;
(statearr_15597_17075[(2)] = inst_15468);

(statearr_15597_17075[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (36))){
var inst_15511 = (state_15559[(23)]);
var inst_15518 = cljs.core.chunk_first(inst_15511);
var inst_15522 = cljs.core.chunk_rest(inst_15511);
var inst_15523 = cljs.core.count(inst_15518);
var inst_15493 = inst_15522;
var inst_15494 = inst_15518;
var inst_15495 = inst_15523;
var inst_15496 = (0);
var state_15559__$1 = (function (){var statearr_15598 = state_15559;
(statearr_15598[(19)] = inst_15493);

(statearr_15598[(9)] = inst_15494);

(statearr_15598[(20)] = inst_15495);

(statearr_15598[(10)] = inst_15496);

return statearr_15598;
})();
var statearr_15599_17076 = state_15559__$1;
(statearr_15599_17076[(2)] = null);

(statearr_15599_17076[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (41))){
var inst_15511 = (state_15559[(23)]);
var inst_15532 = (state_15559[(2)]);
var inst_15533 = cljs.core.next(inst_15511);
var inst_15493 = inst_15533;
var inst_15494 = null;
var inst_15495 = (0);
var inst_15496 = (0);
var state_15559__$1 = (function (){var statearr_15601 = state_15559;
(statearr_15601[(25)] = inst_15532);

(statearr_15601[(19)] = inst_15493);

(statearr_15601[(9)] = inst_15494);

(statearr_15601[(20)] = inst_15495);

(statearr_15601[(10)] = inst_15496);

return statearr_15601;
})();
var statearr_15602_17077 = state_15559__$1;
(statearr_15602_17077[(2)] = null);

(statearr_15602_17077[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (43))){
var state_15559__$1 = state_15559;
var statearr_15605_17078 = state_15559__$1;
(statearr_15605_17078[(2)] = null);

(statearr_15605_17078[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (29))){
var inst_15541 = (state_15559[(2)]);
var state_15559__$1 = state_15559;
var statearr_15607_17079 = state_15559__$1;
(statearr_15607_17079[(2)] = inst_15541);

(statearr_15607_17079[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (44))){
var inst_15550 = (state_15559[(2)]);
var state_15559__$1 = (function (){var statearr_15609 = state_15559;
(statearr_15609[(26)] = inst_15550);

return statearr_15609;
})();
var statearr_15610_17080 = state_15559__$1;
(statearr_15610_17080[(2)] = null);

(statearr_15610_17080[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (6))){
var inst_15485 = (state_15559[(27)]);
var inst_15484 = cljs.core.deref(cs);
var inst_15485__$1 = cljs.core.keys(inst_15484);
var inst_15486 = cljs.core.count(inst_15485__$1);
var inst_15487 = cljs.core.reset_BANG_(dctr,inst_15486);
var inst_15492 = cljs.core.seq(inst_15485__$1);
var inst_15493 = inst_15492;
var inst_15494 = null;
var inst_15495 = (0);
var inst_15496 = (0);
var state_15559__$1 = (function (){var statearr_15611 = state_15559;
(statearr_15611[(27)] = inst_15485__$1);

(statearr_15611[(28)] = inst_15487);

(statearr_15611[(19)] = inst_15493);

(statearr_15611[(9)] = inst_15494);

(statearr_15611[(20)] = inst_15495);

(statearr_15611[(10)] = inst_15496);

return statearr_15611;
})();
var statearr_15612_17081 = state_15559__$1;
(statearr_15612_17081[(2)] = null);

(statearr_15612_17081[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (28))){
var inst_15493 = (state_15559[(19)]);
var inst_15511 = (state_15559[(23)]);
var inst_15511__$1 = cljs.core.seq(inst_15493);
var state_15559__$1 = (function (){var statearr_15613 = state_15559;
(statearr_15613[(23)] = inst_15511__$1);

return statearr_15613;
})();
if(inst_15511__$1){
var statearr_15614_17082 = state_15559__$1;
(statearr_15614_17082[(1)] = (33));

} else {
var statearr_15615_17083 = state_15559__$1;
(statearr_15615_17083[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (25))){
var inst_15496 = (state_15559[(10)]);
var inst_15495 = (state_15559[(20)]);
var inst_15498 = (inst_15496 < inst_15495);
var inst_15499 = inst_15498;
var state_15559__$1 = state_15559;
if(cljs.core.truth_(inst_15499)){
var statearr_15616_17087 = state_15559__$1;
(statearr_15616_17087[(1)] = (27));

} else {
var statearr_15617_17088 = state_15559__$1;
(statearr_15617_17088[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (34))){
var state_15559__$1 = state_15559;
var statearr_15618_17089 = state_15559__$1;
(statearr_15618_17089[(2)] = null);

(statearr_15618_17089[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (17))){
var state_15559__$1 = state_15559;
var statearr_15619_17090 = state_15559__$1;
(statearr_15619_17090[(2)] = null);

(statearr_15619_17090[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (3))){
var inst_15555 = (state_15559[(2)]);
var state_15559__$1 = state_15559;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15559__$1,inst_15555);
} else {
if((state_val_15562 === (12))){
var inst_15480 = (state_15559[(2)]);
var state_15559__$1 = state_15559;
var statearr_15620_17091 = state_15559__$1;
(statearr_15620_17091[(2)] = inst_15480);

(statearr_15620_17091[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (2))){
var state_15559__$1 = state_15559;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15559__$1,(4),ch);
} else {
if((state_val_15562 === (23))){
var state_15559__$1 = state_15559;
var statearr_15622_17092 = state_15559__$1;
(statearr_15622_17092[(2)] = null);

(statearr_15622_17092[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (35))){
var inst_15539 = (state_15559[(2)]);
var state_15559__$1 = state_15559;
var statearr_15623_17093 = state_15559__$1;
(statearr_15623_17093[(2)] = inst_15539);

(statearr_15623_17093[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (19))){
var inst_15446 = (state_15559[(7)]);
var inst_15454 = cljs.core.chunk_first(inst_15446);
var inst_15457 = cljs.core.chunk_rest(inst_15446);
var inst_15458 = cljs.core.count(inst_15454);
var inst_15424 = inst_15457;
var inst_15425 = inst_15454;
var inst_15426 = inst_15458;
var inst_15427 = (0);
var state_15559__$1 = (function (){var statearr_15626 = state_15559;
(statearr_15626[(14)] = inst_15424);

(statearr_15626[(15)] = inst_15425);

(statearr_15626[(16)] = inst_15426);

(statearr_15626[(17)] = inst_15427);

return statearr_15626;
})();
var statearr_15627_17094 = state_15559__$1;
(statearr_15627_17094[(2)] = null);

(statearr_15627_17094[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (11))){
var inst_15424 = (state_15559[(14)]);
var inst_15446 = (state_15559[(7)]);
var inst_15446__$1 = cljs.core.seq(inst_15424);
var state_15559__$1 = (function (){var statearr_15628 = state_15559;
(statearr_15628[(7)] = inst_15446__$1);

return statearr_15628;
})();
if(inst_15446__$1){
var statearr_15629_17099 = state_15559__$1;
(statearr_15629_17099[(1)] = (16));

} else {
var statearr_15630_17100 = state_15559__$1;
(statearr_15630_17100[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (9))){
var inst_15482 = (state_15559[(2)]);
var state_15559__$1 = state_15559;
var statearr_15631_17101 = state_15559__$1;
(statearr_15631_17101[(2)] = inst_15482);

(statearr_15631_17101[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (5))){
var inst_15422 = cljs.core.deref(cs);
var inst_15423 = cljs.core.seq(inst_15422);
var inst_15424 = inst_15423;
var inst_15425 = null;
var inst_15426 = (0);
var inst_15427 = (0);
var state_15559__$1 = (function (){var statearr_15632 = state_15559;
(statearr_15632[(14)] = inst_15424);

(statearr_15632[(15)] = inst_15425);

(statearr_15632[(16)] = inst_15426);

(statearr_15632[(17)] = inst_15427);

return statearr_15632;
})();
var statearr_15637_17102 = state_15559__$1;
(statearr_15637_17102[(2)] = null);

(statearr_15637_17102[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (14))){
var state_15559__$1 = state_15559;
var statearr_15646_17103 = state_15559__$1;
(statearr_15646_17103[(2)] = null);

(statearr_15646_17103[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (45))){
var inst_15547 = (state_15559[(2)]);
var state_15559__$1 = state_15559;
var statearr_15647_17104 = state_15559__$1;
(statearr_15647_17104[(2)] = inst_15547);

(statearr_15647_17104[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (26))){
var inst_15485 = (state_15559[(27)]);
var inst_15543 = (state_15559[(2)]);
var inst_15544 = cljs.core.seq(inst_15485);
var state_15559__$1 = (function (){var statearr_15648 = state_15559;
(statearr_15648[(29)] = inst_15543);

return statearr_15648;
})();
if(inst_15544){
var statearr_15649_17105 = state_15559__$1;
(statearr_15649_17105[(1)] = (42));

} else {
var statearr_15650_17106 = state_15559__$1;
(statearr_15650_17106[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (16))){
var inst_15446 = (state_15559[(7)]);
var inst_15448 = cljs.core.chunked_seq_QMARK_(inst_15446);
var state_15559__$1 = state_15559;
if(inst_15448){
var statearr_15651_17107 = state_15559__$1;
(statearr_15651_17107[(1)] = (19));

} else {
var statearr_15652_17108 = state_15559__$1;
(statearr_15652_17108[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (38))){
var inst_15536 = (state_15559[(2)]);
var state_15559__$1 = state_15559;
var statearr_15653_17109 = state_15559__$1;
(statearr_15653_17109[(2)] = inst_15536);

(statearr_15653_17109[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (30))){
var state_15559__$1 = state_15559;
var statearr_15654_17110 = state_15559__$1;
(statearr_15654_17110[(2)] = null);

(statearr_15654_17110[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (10))){
var inst_15425 = (state_15559[(15)]);
var inst_15427 = (state_15559[(17)]);
var inst_15435 = cljs.core._nth(inst_15425,inst_15427);
var inst_15436 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_15435,(0),null);
var inst_15437 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_15435,(1),null);
var state_15559__$1 = (function (){var statearr_15655 = state_15559;
(statearr_15655[(24)] = inst_15436);

return statearr_15655;
})();
if(cljs.core.truth_(inst_15437)){
var statearr_15656_17111 = state_15559__$1;
(statearr_15656_17111[(1)] = (13));

} else {
var statearr_15657_17112 = state_15559__$1;
(statearr_15657_17112[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (18))){
var inst_15478 = (state_15559[(2)]);
var state_15559__$1 = state_15559;
var statearr_15660_17113 = state_15559__$1;
(statearr_15660_17113[(2)] = inst_15478);

(statearr_15660_17113[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (42))){
var state_15559__$1 = state_15559;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15559__$1,(45),dchan);
} else {
if((state_val_15562 === (37))){
var inst_15511 = (state_15559[(23)]);
var inst_15526 = (state_15559[(22)]);
var inst_15415 = (state_15559[(12)]);
var inst_15526__$1 = cljs.core.first(inst_15511);
var inst_15527 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_15526__$1,inst_15415,done);
var state_15559__$1 = (function (){var statearr_15662 = state_15559;
(statearr_15662[(22)] = inst_15526__$1);

return statearr_15662;
})();
if(cljs.core.truth_(inst_15527)){
var statearr_15663_17114 = state_15559__$1;
(statearr_15663_17114[(1)] = (39));

} else {
var statearr_15664_17115 = state_15559__$1;
(statearr_15664_17115[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15562 === (8))){
var inst_15427 = (state_15559[(17)]);
var inst_15426 = (state_15559[(16)]);
var inst_15429 = (inst_15427 < inst_15426);
var inst_15430 = inst_15429;
var state_15559__$1 = state_15559;
if(cljs.core.truth_(inst_15430)){
var statearr_15667_17116 = state_15559__$1;
(statearr_15667_17116[(1)] = (10));

} else {
var statearr_15670_17117 = state_15559__$1;
(statearr_15670_17117[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__14613__auto__ = null;
var cljs$core$async$mult_$_state_machine__14613__auto____0 = (function (){
var statearr_15673 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15673[(0)] = cljs$core$async$mult_$_state_machine__14613__auto__);

(statearr_15673[(1)] = (1));

return statearr_15673;
});
var cljs$core$async$mult_$_state_machine__14613__auto____1 = (function (state_15559){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_15559);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e15674){var ex__14616__auto__ = e15674;
var statearr_15677_17118 = state_15559;
(statearr_15677_17118[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_15559[(4)]))){
var statearr_15678_17119 = state_15559;
(statearr_15678_17119[(1)] = cljs.core.first((state_15559[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17120 = state_15559;
state_15559 = G__17120;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__14613__auto__ = function(state_15559){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__14613__auto____1.call(this,state_15559);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__14613__auto____0;
cljs$core$async$mult_$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__14613__auto____1;
return cljs$core$async$mult_$_state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_15679 = f__14689__auto__();
(statearr_15679[(6)] = c__14688__auto___17053);

return statearr_15679;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__15681 = arguments.length;
switch (G__15681) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_17126 = (function (m,ch){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5374__auto__.call(null,m,ch));
} else {
var m__5372__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5372__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_17126(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_17127 = (function (m,ch){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5374__auto__.call(null,m,ch));
} else {
var m__5372__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5372__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_17127(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_17128 = (function (m){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5374__auto__.call(null,m));
} else {
var m__5372__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5372__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_17128(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_17129 = (function (m,state_map){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5374__auto__.call(null,m,state_map));
} else {
var m__5372__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5372__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_17129(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_17130 = (function (m,mode){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5374__auto__.call(null,m,mode));
} else {
var m__5372__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5372__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_17130(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5755__auto__ = [];
var len__5749__auto___17134 = arguments.length;
var i__5750__auto___17135 = (0);
while(true){
if((i__5750__auto___17135 < len__5749__auto___17134)){
args__5755__auto__.push((arguments[i__5750__auto___17135]));

var G__17136 = (i__5750__auto___17135 + (1));
i__5750__auto___17135 = G__17136;
continue;
} else {
}
break;
}

var argseq__5756__auto__ = ((((3) < args__5755__auto__.length))?(new cljs.core.IndexedSeq(args__5755__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5756__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__15695){
var map__15696 = p__15695;
var map__15696__$1 = cljs.core.__destructure_map(map__15696);
var opts = map__15696__$1;
var statearr_15697_17137 = state;
(statearr_15697_17137[(1)] = cont_block);


var temp__5823__auto__ = cljs.core.async.do_alts((function (val){
var statearr_15700_17138 = state;
(statearr_15700_17138[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5823__auto__)){
var cb = temp__5823__auto__;
var statearr_15702_17139 = state;
(statearr_15702_17139[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq15690){
var G__15691 = cljs.core.first(seq15690);
var seq15690__$1 = cljs.core.next(seq15690);
var G__15692 = cljs.core.first(seq15690__$1);
var seq15690__$2 = cljs.core.next(seq15690__$1);
var G__15693 = cljs.core.first(seq15690__$2);
var seq15690__$3 = cljs.core.next(seq15690__$2);
var self__5734__auto__ = this;
return self__5734__auto__.cljs$core$IFn$_invoke$arity$variadic(G__15691,G__15692,G__15693,seq15690__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15703 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta15704){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta15704 = meta15704;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15703.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15705,meta15704__$1){
var self__ = this;
var _15705__$1 = this;
return (new cljs.core.async.t_cljs$core$async15703(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta15704__$1));
}));

(cljs.core.async.t_cljs$core$async15703.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15705){
var self__ = this;
var _15705__$1 = this;
return self__.meta15704;
}));

(cljs.core.async.t_cljs$core$async15703.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15703.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async15703.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15703.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async15703.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async15703.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async15703.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async15703.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async15703.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta15704","meta15704",1394015477,null)], null);
}));

(cljs.core.async.t_cljs$core$async15703.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15703.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15703");

(cljs.core.async.t_cljs$core$async15703.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async15703");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15703.
 */
cljs.core.async.__GT_t_cljs$core$async15703 = (function cljs$core$async$__GT_t_cljs$core$async15703(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta15704){
return (new cljs.core.async.t_cljs$core$async15703(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta15704));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && (cljs.core.seq(solos))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async15703(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__14688__auto___17146 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_15788){
var state_val_15789 = (state_15788[(1)]);
if((state_val_15789 === (7))){
var inst_15746 = (state_15788[(2)]);
var state_15788__$1 = state_15788;
if(cljs.core.truth_(inst_15746)){
var statearr_15790_17147 = state_15788__$1;
(statearr_15790_17147[(1)] = (8));

} else {
var statearr_15791_17148 = state_15788__$1;
(statearr_15791_17148[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (20))){
var inst_15739 = (state_15788[(7)]);
var state_15788__$1 = state_15788;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15788__$1,(23),out,inst_15739);
} else {
if((state_val_15789 === (1))){
var inst_15710 = calc_state();
var inst_15711 = cljs.core.__destructure_map(inst_15710);
var inst_15712 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_15711,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_15713 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_15711,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_15714 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_15711,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_15715 = inst_15710;
var state_15788__$1 = (function (){var statearr_15792 = state_15788;
(statearr_15792[(8)] = inst_15712);

(statearr_15792[(9)] = inst_15713);

(statearr_15792[(10)] = inst_15714);

(statearr_15792[(11)] = inst_15715);

return statearr_15792;
})();
var statearr_15793_17149 = state_15788__$1;
(statearr_15793_17149[(2)] = null);

(statearr_15793_17149[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (24))){
var inst_15722 = (state_15788[(12)]);
var inst_15715 = inst_15722;
var state_15788__$1 = (function (){var statearr_15797 = state_15788;
(statearr_15797[(11)] = inst_15715);

return statearr_15797;
})();
var statearr_15798_17150 = state_15788__$1;
(statearr_15798_17150[(2)] = null);

(statearr_15798_17150[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (4))){
var inst_15739 = (state_15788[(7)]);
var inst_15741 = (state_15788[(13)]);
var inst_15738 = (state_15788[(2)]);
var inst_15739__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_15738,(0),null);
var inst_15740 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_15738,(1),null);
var inst_15741__$1 = (inst_15739__$1 == null);
var state_15788__$1 = (function (){var statearr_15799 = state_15788;
(statearr_15799[(7)] = inst_15739__$1);

(statearr_15799[(14)] = inst_15740);

(statearr_15799[(13)] = inst_15741__$1);

return statearr_15799;
})();
if(cljs.core.truth_(inst_15741__$1)){
var statearr_15800_17153 = state_15788__$1;
(statearr_15800_17153[(1)] = (5));

} else {
var statearr_15801_17154 = state_15788__$1;
(statearr_15801_17154[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (15))){
var inst_15723 = (state_15788[(15)]);
var inst_15762 = (state_15788[(16)]);
var inst_15762__$1 = cljs.core.empty_QMARK_(inst_15723);
var state_15788__$1 = (function (){var statearr_15810 = state_15788;
(statearr_15810[(16)] = inst_15762__$1);

return statearr_15810;
})();
if(inst_15762__$1){
var statearr_15811_17155 = state_15788__$1;
(statearr_15811_17155[(1)] = (17));

} else {
var statearr_15812_17156 = state_15788__$1;
(statearr_15812_17156[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (21))){
var inst_15722 = (state_15788[(12)]);
var inst_15715 = inst_15722;
var state_15788__$1 = (function (){var statearr_15813 = state_15788;
(statearr_15813[(11)] = inst_15715);

return statearr_15813;
})();
var statearr_15814_17158 = state_15788__$1;
(statearr_15814_17158[(2)] = null);

(statearr_15814_17158[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (13))){
var inst_15753 = (state_15788[(2)]);
var inst_15754 = calc_state();
var inst_15715 = inst_15754;
var state_15788__$1 = (function (){var statearr_15818 = state_15788;
(statearr_15818[(17)] = inst_15753);

(statearr_15818[(11)] = inst_15715);

return statearr_15818;
})();
var statearr_15819_17160 = state_15788__$1;
(statearr_15819_17160[(2)] = null);

(statearr_15819_17160[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (22))){
var inst_15782 = (state_15788[(2)]);
var state_15788__$1 = state_15788;
var statearr_15822_17161 = state_15788__$1;
(statearr_15822_17161[(2)] = inst_15782);

(statearr_15822_17161[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (6))){
var inst_15740 = (state_15788[(14)]);
var inst_15744 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_15740,change);
var state_15788__$1 = state_15788;
var statearr_15826_17162 = state_15788__$1;
(statearr_15826_17162[(2)] = inst_15744);

(statearr_15826_17162[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (25))){
var state_15788__$1 = state_15788;
var statearr_15827_17163 = state_15788__$1;
(statearr_15827_17163[(2)] = null);

(statearr_15827_17163[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (17))){
var inst_15728 = (state_15788[(18)]);
var inst_15740 = (state_15788[(14)]);
var inst_15764 = (inst_15728.cljs$core$IFn$_invoke$arity$1 ? inst_15728.cljs$core$IFn$_invoke$arity$1(inst_15740) : inst_15728.call(null,inst_15740));
var inst_15765 = cljs.core.not(inst_15764);
var state_15788__$1 = state_15788;
var statearr_15830_17164 = state_15788__$1;
(statearr_15830_17164[(2)] = inst_15765);

(statearr_15830_17164[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (3))){
var inst_15786 = (state_15788[(2)]);
var state_15788__$1 = state_15788;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15788__$1,inst_15786);
} else {
if((state_val_15789 === (12))){
var state_15788__$1 = state_15788;
var statearr_15833_17169 = state_15788__$1;
(statearr_15833_17169[(2)] = null);

(statearr_15833_17169[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (2))){
var inst_15715 = (state_15788[(11)]);
var inst_15722 = (state_15788[(12)]);
var inst_15722__$1 = cljs.core.__destructure_map(inst_15715);
var inst_15723 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_15722__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_15728 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_15722__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_15729 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_15722__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_15788__$1 = (function (){var statearr_15837 = state_15788;
(statearr_15837[(12)] = inst_15722__$1);

(statearr_15837[(15)] = inst_15723);

(statearr_15837[(18)] = inst_15728);

return statearr_15837;
})();
return cljs.core.async.ioc_alts_BANG_(state_15788__$1,(4),inst_15729);
} else {
if((state_val_15789 === (23))){
var inst_15773 = (state_15788[(2)]);
var state_15788__$1 = state_15788;
if(cljs.core.truth_(inst_15773)){
var statearr_15843_17173 = state_15788__$1;
(statearr_15843_17173[(1)] = (24));

} else {
var statearr_15844_17174 = state_15788__$1;
(statearr_15844_17174[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (19))){
var inst_15768 = (state_15788[(2)]);
var state_15788__$1 = state_15788;
var statearr_15847_17175 = state_15788__$1;
(statearr_15847_17175[(2)] = inst_15768);

(statearr_15847_17175[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (11))){
var inst_15740 = (state_15788[(14)]);
var inst_15750 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_15740);
var state_15788__$1 = state_15788;
var statearr_15848_17176 = state_15788__$1;
(statearr_15848_17176[(2)] = inst_15750);

(statearr_15848_17176[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (9))){
var inst_15723 = (state_15788[(15)]);
var inst_15740 = (state_15788[(14)]);
var inst_15757 = (state_15788[(19)]);
var inst_15757__$1 = (inst_15723.cljs$core$IFn$_invoke$arity$1 ? inst_15723.cljs$core$IFn$_invoke$arity$1(inst_15740) : inst_15723.call(null,inst_15740));
var state_15788__$1 = (function (){var statearr_15851 = state_15788;
(statearr_15851[(19)] = inst_15757__$1);

return statearr_15851;
})();
if(cljs.core.truth_(inst_15757__$1)){
var statearr_15852_17177 = state_15788__$1;
(statearr_15852_17177[(1)] = (14));

} else {
var statearr_15853_17181 = state_15788__$1;
(statearr_15853_17181[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (5))){
var inst_15741 = (state_15788[(13)]);
var state_15788__$1 = state_15788;
var statearr_15854_17182 = state_15788__$1;
(statearr_15854_17182[(2)] = inst_15741);

(statearr_15854_17182[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (14))){
var inst_15757 = (state_15788[(19)]);
var state_15788__$1 = state_15788;
var statearr_15855_17183 = state_15788__$1;
(statearr_15855_17183[(2)] = inst_15757);

(statearr_15855_17183[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (26))){
var inst_15778 = (state_15788[(2)]);
var state_15788__$1 = state_15788;
var statearr_15856_17184 = state_15788__$1;
(statearr_15856_17184[(2)] = inst_15778);

(statearr_15856_17184[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (16))){
var inst_15770 = (state_15788[(2)]);
var state_15788__$1 = state_15788;
if(cljs.core.truth_(inst_15770)){
var statearr_15857_17185 = state_15788__$1;
(statearr_15857_17185[(1)] = (20));

} else {
var statearr_15858_17186 = state_15788__$1;
(statearr_15858_17186[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (10))){
var inst_15784 = (state_15788[(2)]);
var state_15788__$1 = state_15788;
var statearr_15859_17187 = state_15788__$1;
(statearr_15859_17187[(2)] = inst_15784);

(statearr_15859_17187[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (18))){
var inst_15762 = (state_15788[(16)]);
var state_15788__$1 = state_15788;
var statearr_15860_17191 = state_15788__$1;
(statearr_15860_17191[(2)] = inst_15762);

(statearr_15860_17191[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15789 === (8))){
var inst_15739 = (state_15788[(7)]);
var inst_15748 = (inst_15739 == null);
var state_15788__$1 = state_15788;
if(cljs.core.truth_(inst_15748)){
var statearr_15861_17192 = state_15788__$1;
(statearr_15861_17192[(1)] = (11));

} else {
var statearr_15862_17193 = state_15788__$1;
(statearr_15862_17193[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__14613__auto__ = null;
var cljs$core$async$mix_$_state_machine__14613__auto____0 = (function (){
var statearr_15865 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_15865[(0)] = cljs$core$async$mix_$_state_machine__14613__auto__);

(statearr_15865[(1)] = (1));

return statearr_15865;
});
var cljs$core$async$mix_$_state_machine__14613__auto____1 = (function (state_15788){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_15788);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e15866){var ex__14616__auto__ = e15866;
var statearr_15867_17194 = state_15788;
(statearr_15867_17194[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_15788[(4)]))){
var statearr_15868_17195 = state_15788;
(statearr_15868_17195[(1)] = cljs.core.first((state_15788[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17196 = state_15788;
state_15788 = G__17196;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__14613__auto__ = function(state_15788){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__14613__auto____1.call(this,state_15788);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__14613__auto____0;
cljs$core$async$mix_$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__14613__auto____1;
return cljs$core$async$mix_$_state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_15869 = f__14689__auto__();
(statearr_15869[(6)] = c__14688__auto___17146);

return statearr_15869;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_17197 = (function (p,v,ch,close_QMARK_){
var x__5373__auto__ = (((p == null))?null:p);
var m__5374__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5374__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5372__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5372__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_17197(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_17201 = (function (p,v,ch){
var x__5373__auto__ = (((p == null))?null:p);
var m__5374__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5374__auto__.call(null,p,v,ch));
} else {
var m__5372__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5372__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_17201(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_17206 = (function() {
var G__17207 = null;
var G__17207__1 = (function (p){
var x__5373__auto__ = (((p == null))?null:p);
var m__5374__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5374__auto__.call(null,p));
} else {
var m__5372__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5372__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__17207__2 = (function (p,v){
var x__5373__auto__ = (((p == null))?null:p);
var m__5374__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5374__auto__.call(null,p,v));
} else {
var m__5372__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5372__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__17207 = function(p,v){
switch(arguments.length){
case 1:
return G__17207__1.call(this,p);
case 2:
return G__17207__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__17207.cljs$core$IFn$_invoke$arity$1 = G__17207__1;
G__17207.cljs$core$IFn$_invoke$arity$2 = G__17207__2;
return G__17207;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__15892 = arguments.length;
switch (G__15892) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_17206(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_17206(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15915 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta15916){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta15916 = meta15916;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15915.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15917,meta15916__$1){
var self__ = this;
var _15917__$1 = this;
return (new cljs.core.async.t_cljs$core$async15915(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta15916__$1));
}));

(cljs.core.async.t_cljs$core$async15915.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15917){
var self__ = this;
var _15917__$1 = this;
return self__.meta15916;
}));

(cljs.core.async.t_cljs$core$async15915.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15915.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async15915.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15915.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async15915.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5823__auto__)){
var m = temp__5823__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async15915.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async15915.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async15915.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta15916","meta15916",-1805104511,null)], null);
}));

(cljs.core.async.t_cljs$core$async15915.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15915.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15915");

(cljs.core.async.t_cljs$core$async15915.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async15915");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15915.
 */
cljs.core.async.__GT_t_cljs$core$async15915 = (function cljs$core$async$__GT_t_cljs$core$async15915(ch,topic_fn,buf_fn,mults,ensure_mult,meta15916){
return (new cljs.core.async.t_cljs$core$async15915(ch,topic_fn,buf_fn,mults,ensure_mult,meta15916));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__15906 = arguments.length;
switch (G__15906) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5025__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__15903_SHARP_){
if(cljs.core.truth_((p1__15903_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__15903_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__15903_SHARP_.call(null,topic)))){
return p1__15903_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__15903_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async15915(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__14688__auto___17213 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_16009){
var state_val_16010 = (state_16009[(1)]);
if((state_val_16010 === (7))){
var inst_16005 = (state_16009[(2)]);
var state_16009__$1 = state_16009;
var statearr_16013_17214 = state_16009__$1;
(statearr_16013_17214[(2)] = inst_16005);

(statearr_16013_17214[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (20))){
var state_16009__$1 = state_16009;
var statearr_16014_17215 = state_16009__$1;
(statearr_16014_17215[(2)] = null);

(statearr_16014_17215[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (1))){
var state_16009__$1 = state_16009;
var statearr_16017_17216 = state_16009__$1;
(statearr_16017_17216[(2)] = null);

(statearr_16017_17216[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (24))){
var inst_15988 = (state_16009[(7)]);
var inst_15997 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_15988);
var state_16009__$1 = state_16009;
var statearr_16020_17217 = state_16009__$1;
(statearr_16020_17217[(2)] = inst_15997);

(statearr_16020_17217[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (4))){
var inst_15933 = (state_16009[(8)]);
var inst_15933__$1 = (state_16009[(2)]);
var inst_15936 = (inst_15933__$1 == null);
var state_16009__$1 = (function (){var statearr_16025 = state_16009;
(statearr_16025[(8)] = inst_15933__$1);

return statearr_16025;
})();
if(cljs.core.truth_(inst_15936)){
var statearr_16029_17218 = state_16009__$1;
(statearr_16029_17218[(1)] = (5));

} else {
var statearr_16030_17219 = state_16009__$1;
(statearr_16030_17219[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (15))){
var inst_15982 = (state_16009[(2)]);
var state_16009__$1 = state_16009;
var statearr_16031_17220 = state_16009__$1;
(statearr_16031_17220[(2)] = inst_15982);

(statearr_16031_17220[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (21))){
var inst_16002 = (state_16009[(2)]);
var state_16009__$1 = (function (){var statearr_16032 = state_16009;
(statearr_16032[(9)] = inst_16002);

return statearr_16032;
})();
var statearr_16033_17221 = state_16009__$1;
(statearr_16033_17221[(2)] = null);

(statearr_16033_17221[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (13))){
var inst_15963 = (state_16009[(10)]);
var inst_15965 = cljs.core.chunked_seq_QMARK_(inst_15963);
var state_16009__$1 = state_16009;
if(inst_15965){
var statearr_16038_17224 = state_16009__$1;
(statearr_16038_17224[(1)] = (16));

} else {
var statearr_16039_17225 = state_16009__$1;
(statearr_16039_17225[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (22))){
var inst_15994 = (state_16009[(2)]);
var state_16009__$1 = state_16009;
if(cljs.core.truth_(inst_15994)){
var statearr_16040_17226 = state_16009__$1;
(statearr_16040_17226[(1)] = (23));

} else {
var statearr_16041_17227 = state_16009__$1;
(statearr_16041_17227[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (6))){
var inst_15933 = (state_16009[(8)]);
var inst_15988 = (state_16009[(7)]);
var inst_15990 = (state_16009[(11)]);
var inst_15988__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_15933) : topic_fn.call(null,inst_15933));
var inst_15989 = cljs.core.deref(mults);
var inst_15990__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_15989,inst_15988__$1);
var state_16009__$1 = (function (){var statearr_16042 = state_16009;
(statearr_16042[(7)] = inst_15988__$1);

(statearr_16042[(11)] = inst_15990__$1);

return statearr_16042;
})();
if(cljs.core.truth_(inst_15990__$1)){
var statearr_16043_17228 = state_16009__$1;
(statearr_16043_17228[(1)] = (19));

} else {
var statearr_16045_17230 = state_16009__$1;
(statearr_16045_17230[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (25))){
var inst_15999 = (state_16009[(2)]);
var state_16009__$1 = state_16009;
var statearr_16047_17231 = state_16009__$1;
(statearr_16047_17231[(2)] = inst_15999);

(statearr_16047_17231[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (17))){
var inst_15963 = (state_16009[(10)]);
var inst_15972 = cljs.core.first(inst_15963);
var inst_15973 = cljs.core.async.muxch_STAR_(inst_15972);
var inst_15974 = cljs.core.async.close_BANG_(inst_15973);
var inst_15976 = cljs.core.next(inst_15963);
var inst_15946 = inst_15976;
var inst_15947 = null;
var inst_15948 = (0);
var inst_15949 = (0);
var state_16009__$1 = (function (){var statearr_16048 = state_16009;
(statearr_16048[(12)] = inst_15974);

(statearr_16048[(13)] = inst_15946);

(statearr_16048[(14)] = inst_15947);

(statearr_16048[(15)] = inst_15948);

(statearr_16048[(16)] = inst_15949);

return statearr_16048;
})();
var statearr_16049_17237 = state_16009__$1;
(statearr_16049_17237[(2)] = null);

(statearr_16049_17237[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (3))){
var inst_16007 = (state_16009[(2)]);
var state_16009__$1 = state_16009;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16009__$1,inst_16007);
} else {
if((state_val_16010 === (12))){
var inst_15984 = (state_16009[(2)]);
var state_16009__$1 = state_16009;
var statearr_16051_17238 = state_16009__$1;
(statearr_16051_17238[(2)] = inst_15984);

(statearr_16051_17238[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (2))){
var state_16009__$1 = state_16009;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16009__$1,(4),ch);
} else {
if((state_val_16010 === (23))){
var state_16009__$1 = state_16009;
var statearr_16052_17239 = state_16009__$1;
(statearr_16052_17239[(2)] = null);

(statearr_16052_17239[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (19))){
var inst_15990 = (state_16009[(11)]);
var inst_15933 = (state_16009[(8)]);
var inst_15992 = cljs.core.async.muxch_STAR_(inst_15990);
var state_16009__$1 = state_16009;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16009__$1,(22),inst_15992,inst_15933);
} else {
if((state_val_16010 === (11))){
var inst_15946 = (state_16009[(13)]);
var inst_15963 = (state_16009[(10)]);
var inst_15963__$1 = cljs.core.seq(inst_15946);
var state_16009__$1 = (function (){var statearr_16054 = state_16009;
(statearr_16054[(10)] = inst_15963__$1);

return statearr_16054;
})();
if(inst_15963__$1){
var statearr_16055_17241 = state_16009__$1;
(statearr_16055_17241[(1)] = (13));

} else {
var statearr_16056_17242 = state_16009__$1;
(statearr_16056_17242[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (9))){
var inst_15986 = (state_16009[(2)]);
var state_16009__$1 = state_16009;
var statearr_16057_17243 = state_16009__$1;
(statearr_16057_17243[(2)] = inst_15986);

(statearr_16057_17243[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (5))){
var inst_15943 = cljs.core.deref(mults);
var inst_15944 = cljs.core.vals(inst_15943);
var inst_15945 = cljs.core.seq(inst_15944);
var inst_15946 = inst_15945;
var inst_15947 = null;
var inst_15948 = (0);
var inst_15949 = (0);
var state_16009__$1 = (function (){var statearr_16059 = state_16009;
(statearr_16059[(13)] = inst_15946);

(statearr_16059[(14)] = inst_15947);

(statearr_16059[(15)] = inst_15948);

(statearr_16059[(16)] = inst_15949);

return statearr_16059;
})();
var statearr_16061_17245 = state_16009__$1;
(statearr_16061_17245[(2)] = null);

(statearr_16061_17245[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (14))){
var state_16009__$1 = state_16009;
var statearr_16065_17249 = state_16009__$1;
(statearr_16065_17249[(2)] = null);

(statearr_16065_17249[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (16))){
var inst_15963 = (state_16009[(10)]);
var inst_15967 = cljs.core.chunk_first(inst_15963);
var inst_15968 = cljs.core.chunk_rest(inst_15963);
var inst_15969 = cljs.core.count(inst_15967);
var inst_15946 = inst_15968;
var inst_15947 = inst_15967;
var inst_15948 = inst_15969;
var inst_15949 = (0);
var state_16009__$1 = (function (){var statearr_16066 = state_16009;
(statearr_16066[(13)] = inst_15946);

(statearr_16066[(14)] = inst_15947);

(statearr_16066[(15)] = inst_15948);

(statearr_16066[(16)] = inst_15949);

return statearr_16066;
})();
var statearr_16067_17250 = state_16009__$1;
(statearr_16067_17250[(2)] = null);

(statearr_16067_17250[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (10))){
var inst_15947 = (state_16009[(14)]);
var inst_15949 = (state_16009[(16)]);
var inst_15946 = (state_16009[(13)]);
var inst_15948 = (state_16009[(15)]);
var inst_15954 = cljs.core._nth(inst_15947,inst_15949);
var inst_15956 = cljs.core.async.muxch_STAR_(inst_15954);
var inst_15958 = cljs.core.async.close_BANG_(inst_15956);
var inst_15959 = (inst_15949 + (1));
var tmp16062 = inst_15947;
var tmp16063 = inst_15946;
var tmp16064 = inst_15948;
var inst_15946__$1 = tmp16063;
var inst_15947__$1 = tmp16062;
var inst_15948__$1 = tmp16064;
var inst_15949__$1 = inst_15959;
var state_16009__$1 = (function (){var statearr_16069 = state_16009;
(statearr_16069[(17)] = inst_15958);

(statearr_16069[(13)] = inst_15946__$1);

(statearr_16069[(14)] = inst_15947__$1);

(statearr_16069[(15)] = inst_15948__$1);

(statearr_16069[(16)] = inst_15949__$1);

return statearr_16069;
})();
var statearr_16070_17251 = state_16009__$1;
(statearr_16070_17251[(2)] = null);

(statearr_16070_17251[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (18))){
var inst_15979 = (state_16009[(2)]);
var state_16009__$1 = state_16009;
var statearr_16071_17252 = state_16009__$1;
(statearr_16071_17252[(2)] = inst_15979);

(statearr_16071_17252[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16010 === (8))){
var inst_15949 = (state_16009[(16)]);
var inst_15948 = (state_16009[(15)]);
var inst_15951 = (inst_15949 < inst_15948);
var inst_15952 = inst_15951;
var state_16009__$1 = state_16009;
if(cljs.core.truth_(inst_15952)){
var statearr_16073_17253 = state_16009__$1;
(statearr_16073_17253[(1)] = (10));

} else {
var statearr_16074_17254 = state_16009__$1;
(statearr_16074_17254[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14613__auto__ = null;
var cljs$core$async$state_machine__14613__auto____0 = (function (){
var statearr_16075 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16075[(0)] = cljs$core$async$state_machine__14613__auto__);

(statearr_16075[(1)] = (1));

return statearr_16075;
});
var cljs$core$async$state_machine__14613__auto____1 = (function (state_16009){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_16009);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e16076){var ex__14616__auto__ = e16076;
var statearr_16077_17255 = state_16009;
(statearr_16077_17255[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_16009[(4)]))){
var statearr_16078_17256 = state_16009;
(statearr_16078_17256[(1)] = cljs.core.first((state_16009[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17257 = state_16009;
state_16009 = G__17257;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$state_machine__14613__auto__ = function(state_16009){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14613__auto____1.call(this,state_16009);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14613__auto____0;
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14613__auto____1;
return cljs$core$async$state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_16079 = f__14689__auto__();
(statearr_16079[(6)] = c__14688__auto___17213);

return statearr_16079;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__16082 = arguments.length;
switch (G__16082) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__16085 = arguments.length;
switch (G__16085) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__16089 = arguments.length;
switch (G__16089) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__14688__auto___17266 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_16136){
var state_val_16137 = (state_16136[(1)]);
if((state_val_16137 === (7))){
var state_16136__$1 = state_16136;
var statearr_16138_17267 = state_16136__$1;
(statearr_16138_17267[(2)] = null);

(statearr_16138_17267[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (1))){
var state_16136__$1 = state_16136;
var statearr_16141_17268 = state_16136__$1;
(statearr_16141_17268[(2)] = null);

(statearr_16141_17268[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (4))){
var inst_16094 = (state_16136[(7)]);
var inst_16093 = (state_16136[(8)]);
var inst_16097 = (inst_16094 < inst_16093);
var state_16136__$1 = state_16136;
if(cljs.core.truth_(inst_16097)){
var statearr_16142_17269 = state_16136__$1;
(statearr_16142_17269[(1)] = (6));

} else {
var statearr_16143_17270 = state_16136__$1;
(statearr_16143_17270[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (15))){
var inst_16122 = (state_16136[(9)]);
var inst_16127 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_16122);
var state_16136__$1 = state_16136;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16136__$1,(17),out,inst_16127);
} else {
if((state_val_16137 === (13))){
var inst_16122 = (state_16136[(9)]);
var inst_16122__$1 = (state_16136[(2)]);
var inst_16123 = cljs.core.some(cljs.core.nil_QMARK_,inst_16122__$1);
var state_16136__$1 = (function (){var statearr_16145 = state_16136;
(statearr_16145[(9)] = inst_16122__$1);

return statearr_16145;
})();
if(cljs.core.truth_(inst_16123)){
var statearr_16146_17272 = state_16136__$1;
(statearr_16146_17272[(1)] = (14));

} else {
var statearr_16147_17273 = state_16136__$1;
(statearr_16147_17273[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (6))){
var state_16136__$1 = state_16136;
var statearr_16148_17274 = state_16136__$1;
(statearr_16148_17274[(2)] = null);

(statearr_16148_17274[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (17))){
var inst_16129 = (state_16136[(2)]);
var state_16136__$1 = (function (){var statearr_16152 = state_16136;
(statearr_16152[(10)] = inst_16129);

return statearr_16152;
})();
var statearr_16153_17275 = state_16136__$1;
(statearr_16153_17275[(2)] = null);

(statearr_16153_17275[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (3))){
var inst_16134 = (state_16136[(2)]);
var state_16136__$1 = state_16136;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16136__$1,inst_16134);
} else {
if((state_val_16137 === (12))){
var _ = (function (){var statearr_16155 = state_16136;
(statearr_16155[(4)] = cljs.core.rest((state_16136[(4)])));

return statearr_16155;
})();
var state_16136__$1 = state_16136;
var ex16150 = (state_16136__$1[(2)]);
var statearr_16157_17276 = state_16136__$1;
(statearr_16157_17276[(5)] = ex16150);


if((ex16150 instanceof Object)){
var statearr_16158_17277 = state_16136__$1;
(statearr_16158_17277[(1)] = (11));

(statearr_16158_17277[(5)] = null);

} else {
throw ex16150;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (2))){
var inst_16092 = cljs.core.reset_BANG_(dctr,cnt);
var inst_16093 = cnt;
var inst_16094 = (0);
var state_16136__$1 = (function (){var statearr_16159 = state_16136;
(statearr_16159[(11)] = inst_16092);

(statearr_16159[(8)] = inst_16093);

(statearr_16159[(7)] = inst_16094);

return statearr_16159;
})();
var statearr_16160_17278 = state_16136__$1;
(statearr_16160_17278[(2)] = null);

(statearr_16160_17278[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (11))){
var inst_16099 = (state_16136[(2)]);
var inst_16100 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_16136__$1 = (function (){var statearr_16162 = state_16136;
(statearr_16162[(12)] = inst_16099);

return statearr_16162;
})();
var statearr_16163_17279 = state_16136__$1;
(statearr_16163_17279[(2)] = inst_16100);

(statearr_16163_17279[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (9))){
var inst_16094 = (state_16136[(7)]);
var _ = (function (){var statearr_16165 = state_16136;
(statearr_16165[(4)] = cljs.core.cons((12),(state_16136[(4)])));

return statearr_16165;
})();
var inst_16108 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_16094) : chs__$1.call(null,inst_16094));
var inst_16109 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_16094) : done.call(null,inst_16094));
var inst_16110 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_16108,inst_16109);
var ___$1 = (function (){var statearr_16169 = state_16136;
(statearr_16169[(4)] = cljs.core.rest((state_16136[(4)])));

return statearr_16169;
})();
var state_16136__$1 = state_16136;
var statearr_16171_17280 = state_16136__$1;
(statearr_16171_17280[(2)] = inst_16110);

(statearr_16171_17280[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (5))){
var inst_16120 = (state_16136[(2)]);
var state_16136__$1 = (function (){var statearr_16172 = state_16136;
(statearr_16172[(13)] = inst_16120);

return statearr_16172;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16136__$1,(13),dchan);
} else {
if((state_val_16137 === (14))){
var inst_16125 = cljs.core.async.close_BANG_(out);
var state_16136__$1 = state_16136;
var statearr_16179_17281 = state_16136__$1;
(statearr_16179_17281[(2)] = inst_16125);

(statearr_16179_17281[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (16))){
var inst_16132 = (state_16136[(2)]);
var state_16136__$1 = state_16136;
var statearr_16181_17282 = state_16136__$1;
(statearr_16181_17282[(2)] = inst_16132);

(statearr_16181_17282[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (10))){
var inst_16094 = (state_16136[(7)]);
var inst_16113 = (state_16136[(2)]);
var inst_16114 = (inst_16094 + (1));
var inst_16094__$1 = inst_16114;
var state_16136__$1 = (function (){var statearr_16184 = state_16136;
(statearr_16184[(14)] = inst_16113);

(statearr_16184[(7)] = inst_16094__$1);

return statearr_16184;
})();
var statearr_16187_17283 = state_16136__$1;
(statearr_16187_17283[(2)] = null);

(statearr_16187_17283[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16137 === (8))){
var inst_16118 = (state_16136[(2)]);
var state_16136__$1 = state_16136;
var statearr_16189_17284 = state_16136__$1;
(statearr_16189_17284[(2)] = inst_16118);

(statearr_16189_17284[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14613__auto__ = null;
var cljs$core$async$state_machine__14613__auto____0 = (function (){
var statearr_16190 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16190[(0)] = cljs$core$async$state_machine__14613__auto__);

(statearr_16190[(1)] = (1));

return statearr_16190;
});
var cljs$core$async$state_machine__14613__auto____1 = (function (state_16136){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_16136);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e16192){var ex__14616__auto__ = e16192;
var statearr_16193_17285 = state_16136;
(statearr_16193_17285[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_16136[(4)]))){
var statearr_16196_17286 = state_16136;
(statearr_16196_17286[(1)] = cljs.core.first((state_16136[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17291 = state_16136;
state_16136 = G__17291;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$state_machine__14613__auto__ = function(state_16136){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14613__auto____1.call(this,state_16136);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14613__auto____0;
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14613__auto____1;
return cljs$core$async$state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_16200 = f__14689__auto__();
(statearr_16200[(6)] = c__14688__auto___17266);

return statearr_16200;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__16209 = arguments.length;
switch (G__16209) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14688__auto___17295 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_16255){
var state_val_16256 = (state_16255[(1)]);
if((state_val_16256 === (7))){
var inst_16224 = (state_16255[(7)]);
var inst_16225 = (state_16255[(8)]);
var inst_16224__$1 = (state_16255[(2)]);
var inst_16225__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16224__$1,(0),null);
var inst_16226 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16224__$1,(1),null);
var inst_16227 = (inst_16225__$1 == null);
var state_16255__$1 = (function (){var statearr_16272 = state_16255;
(statearr_16272[(7)] = inst_16224__$1);

(statearr_16272[(8)] = inst_16225__$1);

(statearr_16272[(9)] = inst_16226);

return statearr_16272;
})();
if(cljs.core.truth_(inst_16227)){
var statearr_16273_17298 = state_16255__$1;
(statearr_16273_17298[(1)] = (8));

} else {
var statearr_16274_17299 = state_16255__$1;
(statearr_16274_17299[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16256 === (1))){
var inst_16214 = cljs.core.vec(chs);
var inst_16215 = inst_16214;
var state_16255__$1 = (function (){var statearr_16275 = state_16255;
(statearr_16275[(10)] = inst_16215);

return statearr_16275;
})();
var statearr_16279_17300 = state_16255__$1;
(statearr_16279_17300[(2)] = null);

(statearr_16279_17300[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16256 === (4))){
var inst_16215 = (state_16255[(10)]);
var state_16255__$1 = state_16255;
return cljs.core.async.ioc_alts_BANG_(state_16255__$1,(7),inst_16215);
} else {
if((state_val_16256 === (6))){
var inst_16246 = (state_16255[(2)]);
var state_16255__$1 = state_16255;
var statearr_16280_17305 = state_16255__$1;
(statearr_16280_17305[(2)] = inst_16246);

(statearr_16280_17305[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16256 === (3))){
var inst_16251 = (state_16255[(2)]);
var state_16255__$1 = state_16255;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16255__$1,inst_16251);
} else {
if((state_val_16256 === (2))){
var inst_16215 = (state_16255[(10)]);
var inst_16217 = cljs.core.count(inst_16215);
var inst_16218 = (inst_16217 > (0));
var state_16255__$1 = state_16255;
if(cljs.core.truth_(inst_16218)){
var statearr_16282_17306 = state_16255__$1;
(statearr_16282_17306[(1)] = (4));

} else {
var statearr_16284_17307 = state_16255__$1;
(statearr_16284_17307[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16256 === (11))){
var inst_16215 = (state_16255[(10)]);
var inst_16239 = (state_16255[(2)]);
var tmp16281 = inst_16215;
var inst_16215__$1 = tmp16281;
var state_16255__$1 = (function (){var statearr_16285 = state_16255;
(statearr_16285[(11)] = inst_16239);

(statearr_16285[(10)] = inst_16215__$1);

return statearr_16285;
})();
var statearr_16286_17308 = state_16255__$1;
(statearr_16286_17308[(2)] = null);

(statearr_16286_17308[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16256 === (9))){
var inst_16225 = (state_16255[(8)]);
var state_16255__$1 = state_16255;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16255__$1,(11),out,inst_16225);
} else {
if((state_val_16256 === (5))){
var inst_16244 = cljs.core.async.close_BANG_(out);
var state_16255__$1 = state_16255;
var statearr_16291_17309 = state_16255__$1;
(statearr_16291_17309[(2)] = inst_16244);

(statearr_16291_17309[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16256 === (10))){
var inst_16242 = (state_16255[(2)]);
var state_16255__$1 = state_16255;
var statearr_16300_17310 = state_16255__$1;
(statearr_16300_17310[(2)] = inst_16242);

(statearr_16300_17310[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16256 === (8))){
var inst_16215 = (state_16255[(10)]);
var inst_16224 = (state_16255[(7)]);
var inst_16225 = (state_16255[(8)]);
var inst_16226 = (state_16255[(9)]);
var inst_16229 = (function (){var cs = inst_16215;
var vec__16220 = inst_16224;
var v = inst_16225;
var c = inst_16226;
return (function (p1__16206_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__16206_SHARP_);
});
})();
var inst_16235 = cljs.core.filterv(inst_16229,inst_16215);
var inst_16215__$1 = inst_16235;
var state_16255__$1 = (function (){var statearr_16302 = state_16255;
(statearr_16302[(10)] = inst_16215__$1);

return statearr_16302;
})();
var statearr_16304_17311 = state_16255__$1;
(statearr_16304_17311[(2)] = null);

(statearr_16304_17311[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14613__auto__ = null;
var cljs$core$async$state_machine__14613__auto____0 = (function (){
var statearr_16309 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16309[(0)] = cljs$core$async$state_machine__14613__auto__);

(statearr_16309[(1)] = (1));

return statearr_16309;
});
var cljs$core$async$state_machine__14613__auto____1 = (function (state_16255){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_16255);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e16311){var ex__14616__auto__ = e16311;
var statearr_16312_17313 = state_16255;
(statearr_16312_17313[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_16255[(4)]))){
var statearr_16315_17315 = state_16255;
(statearr_16315_17315[(1)] = cljs.core.first((state_16255[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17316 = state_16255;
state_16255 = G__17316;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$state_machine__14613__auto__ = function(state_16255){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14613__auto____1.call(this,state_16255);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14613__auto____0;
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14613__auto____1;
return cljs$core$async$state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_16319 = f__14689__auto__();
(statearr_16319[(6)] = c__14688__auto___17295);

return statearr_16319;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__16330 = arguments.length;
switch (G__16330) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14688__auto___17320 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_16363){
var state_val_16364 = (state_16363[(1)]);
if((state_val_16364 === (7))){
var inst_16339 = (state_16363[(7)]);
var inst_16339__$1 = (state_16363[(2)]);
var inst_16340 = (inst_16339__$1 == null);
var inst_16341 = cljs.core.not(inst_16340);
var state_16363__$1 = (function (){var statearr_16368 = state_16363;
(statearr_16368[(7)] = inst_16339__$1);

return statearr_16368;
})();
if(inst_16341){
var statearr_16369_17321 = state_16363__$1;
(statearr_16369_17321[(1)] = (8));

} else {
var statearr_16370_17322 = state_16363__$1;
(statearr_16370_17322[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16364 === (1))){
var inst_16334 = (0);
var state_16363__$1 = (function (){var statearr_16371 = state_16363;
(statearr_16371[(8)] = inst_16334);

return statearr_16371;
})();
var statearr_16372_17323 = state_16363__$1;
(statearr_16372_17323[(2)] = null);

(statearr_16372_17323[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16364 === (4))){
var state_16363__$1 = state_16363;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16363__$1,(7),ch);
} else {
if((state_val_16364 === (6))){
var inst_16355 = (state_16363[(2)]);
var state_16363__$1 = state_16363;
var statearr_16373_17325 = state_16363__$1;
(statearr_16373_17325[(2)] = inst_16355);

(statearr_16373_17325[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16364 === (3))){
var inst_16360 = (state_16363[(2)]);
var inst_16361 = cljs.core.async.close_BANG_(out);
var state_16363__$1 = (function (){var statearr_16374 = state_16363;
(statearr_16374[(9)] = inst_16360);

return statearr_16374;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_16363__$1,inst_16361);
} else {
if((state_val_16364 === (2))){
var inst_16334 = (state_16363[(8)]);
var inst_16336 = (inst_16334 < n);
var state_16363__$1 = state_16363;
if(cljs.core.truth_(inst_16336)){
var statearr_16375_17326 = state_16363__$1;
(statearr_16375_17326[(1)] = (4));

} else {
var statearr_16376_17327 = state_16363__$1;
(statearr_16376_17327[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16364 === (11))){
var inst_16334 = (state_16363[(8)]);
var inst_16347 = (state_16363[(2)]);
var inst_16348 = (inst_16334 + (1));
var inst_16334__$1 = inst_16348;
var state_16363__$1 = (function (){var statearr_16377 = state_16363;
(statearr_16377[(10)] = inst_16347);

(statearr_16377[(8)] = inst_16334__$1);

return statearr_16377;
})();
var statearr_16378_17328 = state_16363__$1;
(statearr_16378_17328[(2)] = null);

(statearr_16378_17328[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16364 === (9))){
var state_16363__$1 = state_16363;
var statearr_16379_17329 = state_16363__$1;
(statearr_16379_17329[(2)] = null);

(statearr_16379_17329[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16364 === (5))){
var state_16363__$1 = state_16363;
var statearr_16380_17330 = state_16363__$1;
(statearr_16380_17330[(2)] = null);

(statearr_16380_17330[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16364 === (10))){
var inst_16352 = (state_16363[(2)]);
var state_16363__$1 = state_16363;
var statearr_16381_17331 = state_16363__$1;
(statearr_16381_17331[(2)] = inst_16352);

(statearr_16381_17331[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16364 === (8))){
var inst_16339 = (state_16363[(7)]);
var state_16363__$1 = state_16363;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16363__$1,(11),out,inst_16339);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14613__auto__ = null;
var cljs$core$async$state_machine__14613__auto____0 = (function (){
var statearr_16382 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_16382[(0)] = cljs$core$async$state_machine__14613__auto__);

(statearr_16382[(1)] = (1));

return statearr_16382;
});
var cljs$core$async$state_machine__14613__auto____1 = (function (state_16363){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_16363);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e16383){var ex__14616__auto__ = e16383;
var statearr_16384_17335 = state_16363;
(statearr_16384_17335[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_16363[(4)]))){
var statearr_16385_17336 = state_16363;
(statearr_16385_17336[(1)] = cljs.core.first((state_16363[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17337 = state_16363;
state_16363 = G__17337;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$state_machine__14613__auto__ = function(state_16363){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14613__auto____1.call(this,state_16363);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14613__auto____0;
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14613__auto____1;
return cljs$core$async$state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_16386 = f__14689__auto__();
(statearr_16386[(6)] = c__14688__auto___17320);

return statearr_16386;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16395 = (function (f,ch,meta16389,_,fn1,meta16396){
this.f = f;
this.ch = ch;
this.meta16389 = meta16389;
this._ = _;
this.fn1 = fn1;
this.meta16396 = meta16396;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16395.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16397,meta16396__$1){
var self__ = this;
var _16397__$1 = this;
return (new cljs.core.async.t_cljs$core$async16395(self__.f,self__.ch,self__.meta16389,self__._,self__.fn1,meta16396__$1));
}));

(cljs.core.async.t_cljs$core$async16395.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16397){
var self__ = this;
var _16397__$1 = this;
return self__.meta16396;
}));

(cljs.core.async.t_cljs$core$async16395.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16395.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async16395.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async16395.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__16387_SHARP_){
var G__16406 = (((p1__16387_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__16387_SHARP_) : self__.f.call(null,p1__16387_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__16406) : f1.call(null,G__16406));
});
}));

(cljs.core.async.t_cljs$core$async16395.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta16389","meta16389",-1586375751,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async16388","cljs.core.async/t_cljs$core$async16388",-976926653,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta16396","meta16396",1971085863,null)], null);
}));

(cljs.core.async.t_cljs$core$async16395.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16395.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16395");

(cljs.core.async.t_cljs$core$async16395.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async16395");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16395.
 */
cljs.core.async.__GT_t_cljs$core$async16395 = (function cljs$core$async$__GT_t_cljs$core$async16395(f,ch,meta16389,_,fn1,meta16396){
return (new cljs.core.async.t_cljs$core$async16395(f,ch,meta16389,_,fn1,meta16396));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16388 = (function (f,ch,meta16389){
this.f = f;
this.ch = ch;
this.meta16389 = meta16389;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16388.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16390,meta16389__$1){
var self__ = this;
var _16390__$1 = this;
return (new cljs.core.async.t_cljs$core$async16388(self__.f,self__.ch,meta16389__$1));
}));

(cljs.core.async.t_cljs$core$async16388.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16390){
var self__ = this;
var _16390__$1 = this;
return self__.meta16389;
}));

(cljs.core.async.t_cljs$core$async16388.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16388.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async16388.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async16388.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16388.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async16395(self__.f,self__.ch,self__.meta16389,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5023__auto__ = ret;
if(cljs.core.truth_(and__5023__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5023__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__16410 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__16410) : self__.f.call(null,G__16410));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async16388.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16388.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async16388.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta16389","meta16389",-1586375751,null)], null);
}));

(cljs.core.async.t_cljs$core$async16388.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16388.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16388");

(cljs.core.async.t_cljs$core$async16388.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async16388");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16388.
 */
cljs.core.async.__GT_t_cljs$core$async16388 = (function cljs$core$async$__GT_t_cljs$core$async16388(f,ch,meta16389){
return (new cljs.core.async.t_cljs$core$async16388(f,ch,meta16389));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async16388(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16418 = (function (f,ch,meta16419){
this.f = f;
this.ch = ch;
this.meta16419 = meta16419;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16418.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16420,meta16419__$1){
var self__ = this;
var _16420__$1 = this;
return (new cljs.core.async.t_cljs$core$async16418(self__.f,self__.ch,meta16419__$1));
}));

(cljs.core.async.t_cljs$core$async16418.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16420){
var self__ = this;
var _16420__$1 = this;
return self__.meta16419;
}));

(cljs.core.async.t_cljs$core$async16418.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16418.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async16418.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16418.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async16418.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16418.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async16418.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta16419","meta16419",553595517,null)], null);
}));

(cljs.core.async.t_cljs$core$async16418.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16418.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16418");

(cljs.core.async.t_cljs$core$async16418.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async16418");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16418.
 */
cljs.core.async.__GT_t_cljs$core$async16418 = (function cljs$core$async$__GT_t_cljs$core$async16418(f,ch,meta16419){
return (new cljs.core.async.t_cljs$core$async16418(f,ch,meta16419));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async16418(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16476 = (function (p,ch,meta16477){
this.p = p;
this.ch = ch;
this.meta16477 = meta16477;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16476.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16478,meta16477__$1){
var self__ = this;
var _16478__$1 = this;
return (new cljs.core.async.t_cljs$core$async16476(self__.p,self__.ch,meta16477__$1));
}));

(cljs.core.async.t_cljs$core$async16476.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16478){
var self__ = this;
var _16478__$1 = this;
return self__.meta16477;
}));

(cljs.core.async.t_cljs$core$async16476.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16476.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async16476.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async16476.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16476.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async16476.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16476.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async16476.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta16477","meta16477",-484267583,null)], null);
}));

(cljs.core.async.t_cljs$core$async16476.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16476.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16476");

(cljs.core.async.t_cljs$core$async16476.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async16476");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16476.
 */
cljs.core.async.__GT_t_cljs$core$async16476 = (function cljs$core$async$__GT_t_cljs$core$async16476(p,ch,meta16477){
return (new cljs.core.async.t_cljs$core$async16476(p,ch,meta16477));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async16476(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__16495 = arguments.length;
switch (G__16495) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14688__auto___17360 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_16520){
var state_val_16521 = (state_16520[(1)]);
if((state_val_16521 === (7))){
var inst_16516 = (state_16520[(2)]);
var state_16520__$1 = state_16520;
var statearr_16522_17361 = state_16520__$1;
(statearr_16522_17361[(2)] = inst_16516);

(statearr_16522_17361[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16521 === (1))){
var state_16520__$1 = state_16520;
var statearr_16523_17362 = state_16520__$1;
(statearr_16523_17362[(2)] = null);

(statearr_16523_17362[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16521 === (4))){
var inst_16501 = (state_16520[(7)]);
var inst_16501__$1 = (state_16520[(2)]);
var inst_16502 = (inst_16501__$1 == null);
var state_16520__$1 = (function (){var statearr_16524 = state_16520;
(statearr_16524[(7)] = inst_16501__$1);

return statearr_16524;
})();
if(cljs.core.truth_(inst_16502)){
var statearr_16525_17363 = state_16520__$1;
(statearr_16525_17363[(1)] = (5));

} else {
var statearr_16526_17364 = state_16520__$1;
(statearr_16526_17364[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16521 === (6))){
var inst_16501 = (state_16520[(7)]);
var inst_16506 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_16501) : p.call(null,inst_16501));
var state_16520__$1 = state_16520;
if(cljs.core.truth_(inst_16506)){
var statearr_16528_17369 = state_16520__$1;
(statearr_16528_17369[(1)] = (8));

} else {
var statearr_16529_17370 = state_16520__$1;
(statearr_16529_17370[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16521 === (3))){
var inst_16518 = (state_16520[(2)]);
var state_16520__$1 = state_16520;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16520__$1,inst_16518);
} else {
if((state_val_16521 === (2))){
var state_16520__$1 = state_16520;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16520__$1,(4),ch);
} else {
if((state_val_16521 === (11))){
var inst_16509 = (state_16520[(2)]);
var state_16520__$1 = state_16520;
var statearr_16530_17371 = state_16520__$1;
(statearr_16530_17371[(2)] = inst_16509);

(statearr_16530_17371[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16521 === (9))){
var state_16520__$1 = state_16520;
var statearr_16532_17372 = state_16520__$1;
(statearr_16532_17372[(2)] = null);

(statearr_16532_17372[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16521 === (5))){
var inst_16504 = cljs.core.async.close_BANG_(out);
var state_16520__$1 = state_16520;
var statearr_16534_17373 = state_16520__$1;
(statearr_16534_17373[(2)] = inst_16504);

(statearr_16534_17373[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16521 === (10))){
var inst_16513 = (state_16520[(2)]);
var state_16520__$1 = (function (){var statearr_16535 = state_16520;
(statearr_16535[(8)] = inst_16513);

return statearr_16535;
})();
var statearr_16536_17374 = state_16520__$1;
(statearr_16536_17374[(2)] = null);

(statearr_16536_17374[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16521 === (8))){
var inst_16501 = (state_16520[(7)]);
var state_16520__$1 = state_16520;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16520__$1,(11),out,inst_16501);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14613__auto__ = null;
var cljs$core$async$state_machine__14613__auto____0 = (function (){
var statearr_16537 = [null,null,null,null,null,null,null,null,null];
(statearr_16537[(0)] = cljs$core$async$state_machine__14613__auto__);

(statearr_16537[(1)] = (1));

return statearr_16537;
});
var cljs$core$async$state_machine__14613__auto____1 = (function (state_16520){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_16520);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e16539){var ex__14616__auto__ = e16539;
var statearr_16540_17376 = state_16520;
(statearr_16540_17376[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_16520[(4)]))){
var statearr_16542_17377 = state_16520;
(statearr_16542_17377[(1)] = cljs.core.first((state_16520[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17378 = state_16520;
state_16520 = G__17378;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$state_machine__14613__auto__ = function(state_16520){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14613__auto____1.call(this,state_16520);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14613__auto____0;
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14613__auto____1;
return cljs$core$async$state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_16544 = f__14689__auto__();
(statearr_16544[(6)] = c__14688__auto___17360);

return statearr_16544;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__16547 = arguments.length;
switch (G__16547) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__14688__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_16615){
var state_val_16616 = (state_16615[(1)]);
if((state_val_16616 === (7))){
var inst_16611 = (state_16615[(2)]);
var state_16615__$1 = state_16615;
var statearr_16617_17386 = state_16615__$1;
(statearr_16617_17386[(2)] = inst_16611);

(statearr_16617_17386[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (20))){
var inst_16581 = (state_16615[(7)]);
var inst_16592 = (state_16615[(2)]);
var inst_16593 = cljs.core.next(inst_16581);
var inst_16567 = inst_16593;
var inst_16568 = null;
var inst_16569 = (0);
var inst_16570 = (0);
var state_16615__$1 = (function (){var statearr_16618 = state_16615;
(statearr_16618[(8)] = inst_16592);

(statearr_16618[(9)] = inst_16567);

(statearr_16618[(10)] = inst_16568);

(statearr_16618[(11)] = inst_16569);

(statearr_16618[(12)] = inst_16570);

return statearr_16618;
})();
var statearr_16619_17387 = state_16615__$1;
(statearr_16619_17387[(2)] = null);

(statearr_16619_17387[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (1))){
var state_16615__$1 = state_16615;
var statearr_16620_17393 = state_16615__$1;
(statearr_16620_17393[(2)] = null);

(statearr_16620_17393[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (4))){
var inst_16554 = (state_16615[(13)]);
var inst_16554__$1 = (state_16615[(2)]);
var inst_16555 = (inst_16554__$1 == null);
var state_16615__$1 = (function (){var statearr_16621 = state_16615;
(statearr_16621[(13)] = inst_16554__$1);

return statearr_16621;
})();
if(cljs.core.truth_(inst_16555)){
var statearr_16622_17395 = state_16615__$1;
(statearr_16622_17395[(1)] = (5));

} else {
var statearr_16623_17396 = state_16615__$1;
(statearr_16623_17396[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (15))){
var state_16615__$1 = state_16615;
var statearr_16627_17397 = state_16615__$1;
(statearr_16627_17397[(2)] = null);

(statearr_16627_17397[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (21))){
var state_16615__$1 = state_16615;
var statearr_16628_17398 = state_16615__$1;
(statearr_16628_17398[(2)] = null);

(statearr_16628_17398[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (13))){
var inst_16570 = (state_16615[(12)]);
var inst_16567 = (state_16615[(9)]);
var inst_16568 = (state_16615[(10)]);
var inst_16569 = (state_16615[(11)]);
var inst_16577 = (state_16615[(2)]);
var inst_16578 = (inst_16570 + (1));
var tmp16624 = inst_16569;
var tmp16625 = inst_16568;
var tmp16626 = inst_16567;
var inst_16567__$1 = tmp16626;
var inst_16568__$1 = tmp16625;
var inst_16569__$1 = tmp16624;
var inst_16570__$1 = inst_16578;
var state_16615__$1 = (function (){var statearr_16629 = state_16615;
(statearr_16629[(14)] = inst_16577);

(statearr_16629[(9)] = inst_16567__$1);

(statearr_16629[(10)] = inst_16568__$1);

(statearr_16629[(11)] = inst_16569__$1);

(statearr_16629[(12)] = inst_16570__$1);

return statearr_16629;
})();
var statearr_16630_17399 = state_16615__$1;
(statearr_16630_17399[(2)] = null);

(statearr_16630_17399[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (22))){
var state_16615__$1 = state_16615;
var statearr_16631_17400 = state_16615__$1;
(statearr_16631_17400[(2)] = null);

(statearr_16631_17400[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (6))){
var inst_16554 = (state_16615[(13)]);
var inst_16565 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_16554) : f.call(null,inst_16554));
var inst_16566 = cljs.core.seq(inst_16565);
var inst_16567 = inst_16566;
var inst_16568 = null;
var inst_16569 = (0);
var inst_16570 = (0);
var state_16615__$1 = (function (){var statearr_16632 = state_16615;
(statearr_16632[(9)] = inst_16567);

(statearr_16632[(10)] = inst_16568);

(statearr_16632[(11)] = inst_16569);

(statearr_16632[(12)] = inst_16570);

return statearr_16632;
})();
var statearr_16633_17404 = state_16615__$1;
(statearr_16633_17404[(2)] = null);

(statearr_16633_17404[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (17))){
var inst_16581 = (state_16615[(7)]);
var inst_16585 = cljs.core.chunk_first(inst_16581);
var inst_16586 = cljs.core.chunk_rest(inst_16581);
var inst_16587 = cljs.core.count(inst_16585);
var inst_16567 = inst_16586;
var inst_16568 = inst_16585;
var inst_16569 = inst_16587;
var inst_16570 = (0);
var state_16615__$1 = (function (){var statearr_16634 = state_16615;
(statearr_16634[(9)] = inst_16567);

(statearr_16634[(10)] = inst_16568);

(statearr_16634[(11)] = inst_16569);

(statearr_16634[(12)] = inst_16570);

return statearr_16634;
})();
var statearr_16635_17405 = state_16615__$1;
(statearr_16635_17405[(2)] = null);

(statearr_16635_17405[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (3))){
var inst_16613 = (state_16615[(2)]);
var state_16615__$1 = state_16615;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16615__$1,inst_16613);
} else {
if((state_val_16616 === (12))){
var inst_16601 = (state_16615[(2)]);
var state_16615__$1 = state_16615;
var statearr_16636_17406 = state_16615__$1;
(statearr_16636_17406[(2)] = inst_16601);

(statearr_16636_17406[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (2))){
var state_16615__$1 = state_16615;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16615__$1,(4),in$);
} else {
if((state_val_16616 === (23))){
var inst_16609 = (state_16615[(2)]);
var state_16615__$1 = state_16615;
var statearr_16637_17411 = state_16615__$1;
(statearr_16637_17411[(2)] = inst_16609);

(statearr_16637_17411[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (19))){
var inst_16596 = (state_16615[(2)]);
var state_16615__$1 = state_16615;
var statearr_16638_17412 = state_16615__$1;
(statearr_16638_17412[(2)] = inst_16596);

(statearr_16638_17412[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (11))){
var inst_16567 = (state_16615[(9)]);
var inst_16581 = (state_16615[(7)]);
var inst_16581__$1 = cljs.core.seq(inst_16567);
var state_16615__$1 = (function (){var statearr_16639 = state_16615;
(statearr_16639[(7)] = inst_16581__$1);

return statearr_16639;
})();
if(inst_16581__$1){
var statearr_16640_17413 = state_16615__$1;
(statearr_16640_17413[(1)] = (14));

} else {
var statearr_16641_17414 = state_16615__$1;
(statearr_16641_17414[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (9))){
var inst_16603 = (state_16615[(2)]);
var inst_16604 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_16615__$1 = (function (){var statearr_16642 = state_16615;
(statearr_16642[(15)] = inst_16603);

return statearr_16642;
})();
if(cljs.core.truth_(inst_16604)){
var statearr_16643_17415 = state_16615__$1;
(statearr_16643_17415[(1)] = (21));

} else {
var statearr_16644_17416 = state_16615__$1;
(statearr_16644_17416[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (5))){
var inst_16557 = cljs.core.async.close_BANG_(out);
var state_16615__$1 = state_16615;
var statearr_16645_17417 = state_16615__$1;
(statearr_16645_17417[(2)] = inst_16557);

(statearr_16645_17417[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (14))){
var inst_16581 = (state_16615[(7)]);
var inst_16583 = cljs.core.chunked_seq_QMARK_(inst_16581);
var state_16615__$1 = state_16615;
if(inst_16583){
var statearr_16646_17422 = state_16615__$1;
(statearr_16646_17422[(1)] = (17));

} else {
var statearr_16647_17423 = state_16615__$1;
(statearr_16647_17423[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (16))){
var inst_16599 = (state_16615[(2)]);
var state_16615__$1 = state_16615;
var statearr_16648_17424 = state_16615__$1;
(statearr_16648_17424[(2)] = inst_16599);

(statearr_16648_17424[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16616 === (10))){
var inst_16568 = (state_16615[(10)]);
var inst_16570 = (state_16615[(12)]);
var inst_16575 = cljs.core._nth(inst_16568,inst_16570);
var state_16615__$1 = state_16615;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16615__$1,(13),out,inst_16575);
} else {
if((state_val_16616 === (18))){
var inst_16581 = (state_16615[(7)]);
var inst_16590 = cljs.core.first(inst_16581);
var state_16615__$1 = state_16615;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16615__$1,(20),out,inst_16590);
} else {
if((state_val_16616 === (8))){
var inst_16570 = (state_16615[(12)]);
var inst_16569 = (state_16615[(11)]);
var inst_16572 = (inst_16570 < inst_16569);
var inst_16573 = inst_16572;
var state_16615__$1 = state_16615;
if(cljs.core.truth_(inst_16573)){
var statearr_16649_17432 = state_16615__$1;
(statearr_16649_17432[(1)] = (10));

} else {
var statearr_16650_17433 = state_16615__$1;
(statearr_16650_17433[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__14613__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__14613__auto____0 = (function (){
var statearr_16651 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16651[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__14613__auto__);

(statearr_16651[(1)] = (1));

return statearr_16651;
});
var cljs$core$async$mapcat_STAR__$_state_machine__14613__auto____1 = (function (state_16615){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_16615);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e16652){var ex__14616__auto__ = e16652;
var statearr_16653_17445 = state_16615;
(statearr_16653_17445[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_16615[(4)]))){
var statearr_16654_17446 = state_16615;
(statearr_16654_17446[(1)] = cljs.core.first((state_16615[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17450 = state_16615;
state_16615 = G__17450;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__14613__auto__ = function(state_16615){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__14613__auto____1.call(this,state_16615);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__14613__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__14613__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_16655 = f__14689__auto__();
(statearr_16655[(6)] = c__14688__auto__);

return statearr_16655;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));

return c__14688__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__16658 = arguments.length;
switch (G__16658) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__16661 = arguments.length;
switch (G__16661) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__16665 = arguments.length;
switch (G__16665) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14688__auto___17465 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_16690){
var state_val_16691 = (state_16690[(1)]);
if((state_val_16691 === (7))){
var inst_16685 = (state_16690[(2)]);
var state_16690__$1 = state_16690;
var statearr_16692_17467 = state_16690__$1;
(statearr_16692_17467[(2)] = inst_16685);

(statearr_16692_17467[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16691 === (1))){
var inst_16666 = null;
var state_16690__$1 = (function (){var statearr_16693 = state_16690;
(statearr_16693[(7)] = inst_16666);

return statearr_16693;
})();
var statearr_16694_17468 = state_16690__$1;
(statearr_16694_17468[(2)] = null);

(statearr_16694_17468[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16691 === (4))){
var inst_16669 = (state_16690[(8)]);
var inst_16669__$1 = (state_16690[(2)]);
var inst_16670 = (inst_16669__$1 == null);
var inst_16671 = cljs.core.not(inst_16670);
var state_16690__$1 = (function (){var statearr_16700 = state_16690;
(statearr_16700[(8)] = inst_16669__$1);

return statearr_16700;
})();
if(inst_16671){
var statearr_16702_17470 = state_16690__$1;
(statearr_16702_17470[(1)] = (5));

} else {
var statearr_16703_17471 = state_16690__$1;
(statearr_16703_17471[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16691 === (6))){
var state_16690__$1 = state_16690;
var statearr_16704_17472 = state_16690__$1;
(statearr_16704_17472[(2)] = null);

(statearr_16704_17472[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16691 === (3))){
var inst_16687 = (state_16690[(2)]);
var inst_16688 = cljs.core.async.close_BANG_(out);
var state_16690__$1 = (function (){var statearr_16707 = state_16690;
(statearr_16707[(9)] = inst_16687);

return statearr_16707;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_16690__$1,inst_16688);
} else {
if((state_val_16691 === (2))){
var state_16690__$1 = state_16690;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16690__$1,(4),ch);
} else {
if((state_val_16691 === (11))){
var inst_16669 = (state_16690[(8)]);
var inst_16679 = (state_16690[(2)]);
var inst_16666 = inst_16669;
var state_16690__$1 = (function (){var statearr_16708 = state_16690;
(statearr_16708[(10)] = inst_16679);

(statearr_16708[(7)] = inst_16666);

return statearr_16708;
})();
var statearr_16709_17479 = state_16690__$1;
(statearr_16709_17479[(2)] = null);

(statearr_16709_17479[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16691 === (9))){
var inst_16669 = (state_16690[(8)]);
var state_16690__$1 = state_16690;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16690__$1,(11),out,inst_16669);
} else {
if((state_val_16691 === (5))){
var inst_16669 = (state_16690[(8)]);
var inst_16666 = (state_16690[(7)]);
var inst_16673 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_16669,inst_16666);
var state_16690__$1 = state_16690;
if(inst_16673){
var statearr_16725_17480 = state_16690__$1;
(statearr_16725_17480[(1)] = (8));

} else {
var statearr_16726_17481 = state_16690__$1;
(statearr_16726_17481[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16691 === (10))){
var inst_16682 = (state_16690[(2)]);
var state_16690__$1 = state_16690;
var statearr_16727_17483 = state_16690__$1;
(statearr_16727_17483[(2)] = inst_16682);

(statearr_16727_17483[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16691 === (8))){
var inst_16666 = (state_16690[(7)]);
var tmp16719 = inst_16666;
var inst_16666__$1 = tmp16719;
var state_16690__$1 = (function (){var statearr_16728 = state_16690;
(statearr_16728[(7)] = inst_16666__$1);

return statearr_16728;
})();
var statearr_16729_17486 = state_16690__$1;
(statearr_16729_17486[(2)] = null);

(statearr_16729_17486[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14613__auto__ = null;
var cljs$core$async$state_machine__14613__auto____0 = (function (){
var statearr_16730 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_16730[(0)] = cljs$core$async$state_machine__14613__auto__);

(statearr_16730[(1)] = (1));

return statearr_16730;
});
var cljs$core$async$state_machine__14613__auto____1 = (function (state_16690){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_16690);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e16731){var ex__14616__auto__ = e16731;
var statearr_16732_17489 = state_16690;
(statearr_16732_17489[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_16690[(4)]))){
var statearr_16733_17490 = state_16690;
(statearr_16733_17490[(1)] = cljs.core.first((state_16690[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17492 = state_16690;
state_16690 = G__17492;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$state_machine__14613__auto__ = function(state_16690){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14613__auto____1.call(this,state_16690);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14613__auto____0;
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14613__auto____1;
return cljs$core$async$state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_16737 = f__14689__auto__();
(statearr_16737[(6)] = c__14688__auto___17465);

return statearr_16737;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__16739 = arguments.length;
switch (G__16739) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14688__auto___17497 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_16779){
var state_val_16780 = (state_16779[(1)]);
if((state_val_16780 === (7))){
var inst_16775 = (state_16779[(2)]);
var state_16779__$1 = state_16779;
var statearr_16781_17504 = state_16779__$1;
(statearr_16781_17504[(2)] = inst_16775);

(statearr_16781_17504[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16780 === (1))){
var inst_16741 = (new Array(n));
var inst_16742 = inst_16741;
var inst_16743 = (0);
var state_16779__$1 = (function (){var statearr_16782 = state_16779;
(statearr_16782[(7)] = inst_16742);

(statearr_16782[(8)] = inst_16743);

return statearr_16782;
})();
var statearr_16783_17505 = state_16779__$1;
(statearr_16783_17505[(2)] = null);

(statearr_16783_17505[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16780 === (4))){
var inst_16746 = (state_16779[(9)]);
var inst_16746__$1 = (state_16779[(2)]);
var inst_16747 = (inst_16746__$1 == null);
var inst_16748 = cljs.core.not(inst_16747);
var state_16779__$1 = (function (){var statearr_16784 = state_16779;
(statearr_16784[(9)] = inst_16746__$1);

return statearr_16784;
})();
if(inst_16748){
var statearr_16785_17510 = state_16779__$1;
(statearr_16785_17510[(1)] = (5));

} else {
var statearr_16786_17511 = state_16779__$1;
(statearr_16786_17511[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16780 === (15))){
var inst_16769 = (state_16779[(2)]);
var state_16779__$1 = state_16779;
var statearr_16787_17516 = state_16779__$1;
(statearr_16787_17516[(2)] = inst_16769);

(statearr_16787_17516[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16780 === (13))){
var state_16779__$1 = state_16779;
var statearr_16788_17521 = state_16779__$1;
(statearr_16788_17521[(2)] = null);

(statearr_16788_17521[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16780 === (6))){
var inst_16743 = (state_16779[(8)]);
var inst_16765 = (inst_16743 > (0));
var state_16779__$1 = state_16779;
if(cljs.core.truth_(inst_16765)){
var statearr_16789_17523 = state_16779__$1;
(statearr_16789_17523[(1)] = (12));

} else {
var statearr_16790_17525 = state_16779__$1;
(statearr_16790_17525[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16780 === (3))){
var inst_16777 = (state_16779[(2)]);
var state_16779__$1 = state_16779;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16779__$1,inst_16777);
} else {
if((state_val_16780 === (12))){
var inst_16742 = (state_16779[(7)]);
var inst_16767 = cljs.core.vec(inst_16742);
var state_16779__$1 = state_16779;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16779__$1,(15),out,inst_16767);
} else {
if((state_val_16780 === (2))){
var state_16779__$1 = state_16779;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16779__$1,(4),ch);
} else {
if((state_val_16780 === (11))){
var inst_16759 = (state_16779[(2)]);
var inst_16760 = (new Array(n));
var inst_16742 = inst_16760;
var inst_16743 = (0);
var state_16779__$1 = (function (){var statearr_16791 = state_16779;
(statearr_16791[(10)] = inst_16759);

(statearr_16791[(7)] = inst_16742);

(statearr_16791[(8)] = inst_16743);

return statearr_16791;
})();
var statearr_16792_17558 = state_16779__$1;
(statearr_16792_17558[(2)] = null);

(statearr_16792_17558[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16780 === (9))){
var inst_16742 = (state_16779[(7)]);
var inst_16757 = cljs.core.vec(inst_16742);
var state_16779__$1 = state_16779;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16779__$1,(11),out,inst_16757);
} else {
if((state_val_16780 === (5))){
var inst_16742 = (state_16779[(7)]);
var inst_16743 = (state_16779[(8)]);
var inst_16746 = (state_16779[(9)]);
var inst_16751 = (state_16779[(11)]);
var inst_16750 = (inst_16742[inst_16743] = inst_16746);
var inst_16751__$1 = (inst_16743 + (1));
var inst_16752 = (inst_16751__$1 < n);
var state_16779__$1 = (function (){var statearr_16793 = state_16779;
(statearr_16793[(12)] = inst_16750);

(statearr_16793[(11)] = inst_16751__$1);

return statearr_16793;
})();
if(cljs.core.truth_(inst_16752)){
var statearr_16794_17560 = state_16779__$1;
(statearr_16794_17560[(1)] = (8));

} else {
var statearr_16795_17561 = state_16779__$1;
(statearr_16795_17561[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16780 === (14))){
var inst_16772 = (state_16779[(2)]);
var inst_16773 = cljs.core.async.close_BANG_(out);
var state_16779__$1 = (function (){var statearr_16797 = state_16779;
(statearr_16797[(13)] = inst_16772);

return statearr_16797;
})();
var statearr_16798_17565 = state_16779__$1;
(statearr_16798_17565[(2)] = inst_16773);

(statearr_16798_17565[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16780 === (10))){
var inst_16763 = (state_16779[(2)]);
var state_16779__$1 = state_16779;
var statearr_16799_17568 = state_16779__$1;
(statearr_16799_17568[(2)] = inst_16763);

(statearr_16799_17568[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16780 === (8))){
var inst_16742 = (state_16779[(7)]);
var inst_16751 = (state_16779[(11)]);
var tmp16796 = inst_16742;
var inst_16742__$1 = tmp16796;
var inst_16743 = inst_16751;
var state_16779__$1 = (function (){var statearr_16800 = state_16779;
(statearr_16800[(7)] = inst_16742__$1);

(statearr_16800[(8)] = inst_16743);

return statearr_16800;
})();
var statearr_16801_17570 = state_16779__$1;
(statearr_16801_17570[(2)] = null);

(statearr_16801_17570[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14613__auto__ = null;
var cljs$core$async$state_machine__14613__auto____0 = (function (){
var statearr_16802 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16802[(0)] = cljs$core$async$state_machine__14613__auto__);

(statearr_16802[(1)] = (1));

return statearr_16802;
});
var cljs$core$async$state_machine__14613__auto____1 = (function (state_16779){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_16779);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e16803){var ex__14616__auto__ = e16803;
var statearr_16804_17571 = state_16779;
(statearr_16804_17571[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_16779[(4)]))){
var statearr_16805_17572 = state_16779;
(statearr_16805_17572[(1)] = cljs.core.first((state_16779[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17573 = state_16779;
state_16779 = G__17573;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$state_machine__14613__auto__ = function(state_16779){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14613__auto____1.call(this,state_16779);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14613__auto____0;
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14613__auto____1;
return cljs$core$async$state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_16806 = f__14689__auto__();
(statearr_16806[(6)] = c__14688__auto___17497);

return statearr_16806;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__16808 = arguments.length;
switch (G__16808) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__14688__auto___17589 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__14689__auto__ = (function (){var switch__14612__auto__ = (function (state_16853){
var state_val_16854 = (state_16853[(1)]);
if((state_val_16854 === (7))){
var inst_16849 = (state_16853[(2)]);
var state_16853__$1 = state_16853;
var statearr_16855_17590 = state_16853__$1;
(statearr_16855_17590[(2)] = inst_16849);

(statearr_16855_17590[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (1))){
var inst_16809 = [];
var inst_16810 = inst_16809;
var inst_16811 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_16853__$1 = (function (){var statearr_16856 = state_16853;
(statearr_16856[(7)] = inst_16810);

(statearr_16856[(8)] = inst_16811);

return statearr_16856;
})();
var statearr_16857_17591 = state_16853__$1;
(statearr_16857_17591[(2)] = null);

(statearr_16857_17591[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (4))){
var inst_16814 = (state_16853[(9)]);
var inst_16814__$1 = (state_16853[(2)]);
var inst_16815 = (inst_16814__$1 == null);
var inst_16816 = cljs.core.not(inst_16815);
var state_16853__$1 = (function (){var statearr_16858 = state_16853;
(statearr_16858[(9)] = inst_16814__$1);

return statearr_16858;
})();
if(inst_16816){
var statearr_16859_17592 = state_16853__$1;
(statearr_16859_17592[(1)] = (5));

} else {
var statearr_16860_17593 = state_16853__$1;
(statearr_16860_17593[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (15))){
var inst_16810 = (state_16853[(7)]);
var inst_16841 = cljs.core.vec(inst_16810);
var state_16853__$1 = state_16853;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16853__$1,(18),out,inst_16841);
} else {
if((state_val_16854 === (13))){
var inst_16836 = (state_16853[(2)]);
var state_16853__$1 = state_16853;
var statearr_16861_17594 = state_16853__$1;
(statearr_16861_17594[(2)] = inst_16836);

(statearr_16861_17594[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (6))){
var inst_16810 = (state_16853[(7)]);
var inst_16838 = inst_16810.length;
var inst_16839 = (inst_16838 > (0));
var state_16853__$1 = state_16853;
if(cljs.core.truth_(inst_16839)){
var statearr_16862_17598 = state_16853__$1;
(statearr_16862_17598[(1)] = (15));

} else {
var statearr_16863_17599 = state_16853__$1;
(statearr_16863_17599[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (17))){
var inst_16846 = (state_16853[(2)]);
var inst_16847 = cljs.core.async.close_BANG_(out);
var state_16853__$1 = (function (){var statearr_16864 = state_16853;
(statearr_16864[(10)] = inst_16846);

return statearr_16864;
})();
var statearr_16865_17600 = state_16853__$1;
(statearr_16865_17600[(2)] = inst_16847);

(statearr_16865_17600[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (3))){
var inst_16851 = (state_16853[(2)]);
var state_16853__$1 = state_16853;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16853__$1,inst_16851);
} else {
if((state_val_16854 === (12))){
var inst_16810 = (state_16853[(7)]);
var inst_16829 = cljs.core.vec(inst_16810);
var state_16853__$1 = state_16853;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16853__$1,(14),out,inst_16829);
} else {
if((state_val_16854 === (2))){
var state_16853__$1 = state_16853;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16853__$1,(4),ch);
} else {
if((state_val_16854 === (11))){
var inst_16810 = (state_16853[(7)]);
var inst_16814 = (state_16853[(9)]);
var inst_16818 = (state_16853[(11)]);
var inst_16826 = inst_16810.push(inst_16814);
var tmp16866 = inst_16810;
var inst_16810__$1 = tmp16866;
var inst_16811 = inst_16818;
var state_16853__$1 = (function (){var statearr_16867 = state_16853;
(statearr_16867[(12)] = inst_16826);

(statearr_16867[(7)] = inst_16810__$1);

(statearr_16867[(8)] = inst_16811);

return statearr_16867;
})();
var statearr_16868_17601 = state_16853__$1;
(statearr_16868_17601[(2)] = null);

(statearr_16868_17601[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (9))){
var inst_16811 = (state_16853[(8)]);
var inst_16822 = cljs.core.keyword_identical_QMARK_(inst_16811,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_16853__$1 = state_16853;
var statearr_16869_17603 = state_16853__$1;
(statearr_16869_17603[(2)] = inst_16822);

(statearr_16869_17603[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (5))){
var inst_16814 = (state_16853[(9)]);
var inst_16818 = (state_16853[(11)]);
var inst_16811 = (state_16853[(8)]);
var inst_16819 = (state_16853[(13)]);
var inst_16818__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_16814) : f.call(null,inst_16814));
var inst_16819__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_16818__$1,inst_16811);
var state_16853__$1 = (function (){var statearr_16870 = state_16853;
(statearr_16870[(11)] = inst_16818__$1);

(statearr_16870[(13)] = inst_16819__$1);

return statearr_16870;
})();
if(inst_16819__$1){
var statearr_16871_17605 = state_16853__$1;
(statearr_16871_17605[(1)] = (8));

} else {
var statearr_16872_17606 = state_16853__$1;
(statearr_16872_17606[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (14))){
var inst_16814 = (state_16853[(9)]);
var inst_16818 = (state_16853[(11)]);
var inst_16831 = (state_16853[(2)]);
var inst_16832 = [];
var inst_16833 = inst_16832.push(inst_16814);
var inst_16810 = inst_16832;
var inst_16811 = inst_16818;
var state_16853__$1 = (function (){var statearr_16873 = state_16853;
(statearr_16873[(14)] = inst_16831);

(statearr_16873[(15)] = inst_16833);

(statearr_16873[(7)] = inst_16810);

(statearr_16873[(8)] = inst_16811);

return statearr_16873;
})();
var statearr_16874_17607 = state_16853__$1;
(statearr_16874_17607[(2)] = null);

(statearr_16874_17607[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (16))){
var state_16853__$1 = state_16853;
var statearr_16875_17608 = state_16853__$1;
(statearr_16875_17608[(2)] = null);

(statearr_16875_17608[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (10))){
var inst_16824 = (state_16853[(2)]);
var state_16853__$1 = state_16853;
if(cljs.core.truth_(inst_16824)){
var statearr_16876_17609 = state_16853__$1;
(statearr_16876_17609[(1)] = (11));

} else {
var statearr_16877_17610 = state_16853__$1;
(statearr_16877_17610[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (18))){
var inst_16843 = (state_16853[(2)]);
var state_16853__$1 = state_16853;
var statearr_16878_17611 = state_16853__$1;
(statearr_16878_17611[(2)] = inst_16843);

(statearr_16878_17611[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16854 === (8))){
var inst_16819 = (state_16853[(13)]);
var state_16853__$1 = state_16853;
var statearr_16879_17613 = state_16853__$1;
(statearr_16879_17613[(2)] = inst_16819);

(statearr_16879_17613[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14613__auto__ = null;
var cljs$core$async$state_machine__14613__auto____0 = (function (){
var statearr_16880 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16880[(0)] = cljs$core$async$state_machine__14613__auto__);

(statearr_16880[(1)] = (1));

return statearr_16880;
});
var cljs$core$async$state_machine__14613__auto____1 = (function (state_16853){
while(true){
var ret_value__14614__auto__ = (function (){try{while(true){
var result__14615__auto__ = switch__14612__auto__(state_16853);
if(cljs.core.keyword_identical_QMARK_(result__14615__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14615__auto__;
}
break;
}
}catch (e16881){var ex__14616__auto__ = e16881;
var statearr_16882_17614 = state_16853;
(statearr_16882_17614[(2)] = ex__14616__auto__);


if(cljs.core.seq((state_16853[(4)]))){
var statearr_16883_17615 = state_16853;
(statearr_16883_17615[(1)] = cljs.core.first((state_16853[(4)])));

} else {
throw ex__14616__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14614__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__17616 = state_16853;
state_16853 = G__17616;
continue;
} else {
return ret_value__14614__auto__;
}
break;
}
});
cljs$core$async$state_machine__14613__auto__ = function(state_16853){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14613__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14613__auto____1.call(this,state_16853);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14613__auto____0;
cljs$core$async$state_machine__14613__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14613__auto____1;
return cljs$core$async$state_machine__14613__auto__;
})()
})();
var state__14690__auto__ = (function (){var statearr_16884 = f__14689__auto__();
(statearr_16884[(6)] = c__14688__auto___17589);

return statearr_16884;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__14690__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
