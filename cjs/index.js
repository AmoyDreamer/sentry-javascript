'use strict';

var _errorMessages;
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return exports; }; var exports = {}, Op = Object.prototype, hasOwn = Op.hasOwnProperty, defineProperty = Object.defineProperty || function (obj, key, desc) { obj[key] = desc.value; }, $Symbol = "function" == typeof Symbol ? Symbol : {}, iteratorSymbol = $Symbol.iterator || "@@iterator", asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator", toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag"; function define(obj, key, value) { return Object.defineProperty(obj, key, { value: value, enumerable: !0, configurable: !0, writable: !0 }), obj[key]; } try { define({}, ""); } catch (err) { define = function define(obj, key, value) { return obj[key] = value; }; } function wrap(innerFn, outerFn, self, tryLocsList) { var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator, generator = Object.create(protoGenerator.prototype), context = new Context(tryLocsList || []); return defineProperty(generator, "_invoke", { value: makeInvokeMethod(innerFn, self, context) }), generator; } function tryCatch(fn, obj, arg) { try { return { type: "normal", arg: fn.call(obj, arg) }; } catch (err) { return { type: "throw", arg: err }; } } exports.wrap = wrap; var ContinueSentinel = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var IteratorPrototype = {}; define(IteratorPrototype, iteratorSymbol, function () { return this; }); var getProto = Object.getPrototypeOf, NativeIteratorPrototype = getProto && getProto(getProto(values([]))); NativeIteratorPrototype && NativeIteratorPrototype !== Op && hasOwn.call(NativeIteratorPrototype, iteratorSymbol) && (IteratorPrototype = NativeIteratorPrototype); var Gp = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(IteratorPrototype); function defineIteratorMethods(prototype) { ["next", "throw", "return"].forEach(function (method) { define(prototype, method, function (arg) { return this._invoke(method, arg); }); }); } function AsyncIterator(generator, PromiseImpl) { function invoke(method, arg, resolve, reject) { var record = tryCatch(generator[method], generator, arg); if ("throw" !== record.type) { var result = record.arg, value = result.value; return value && "object" == _typeof(value) && hasOwn.call(value, "__await") ? PromiseImpl.resolve(value.__await).then(function (value) { invoke("next", value, resolve, reject); }, function (err) { invoke("throw", err, resolve, reject); }) : PromiseImpl.resolve(value).then(function (unwrapped) { result.value = unwrapped, resolve(result); }, function (error) { return invoke("throw", error, resolve, reject); }); } reject(record.arg); } var previousPromise; defineProperty(this, "_invoke", { value: function value(method, arg) { function callInvokeWithMethodAndArg() { return new PromiseImpl(function (resolve, reject) { invoke(method, arg, resolve, reject); }); } return previousPromise = previousPromise ? previousPromise.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(innerFn, self, context) { var state = "suspendedStart"; return function (method, arg) { if ("executing" === state) throw new Error("Generator is already running"); if ("completed" === state) { if ("throw" === method) throw arg; return doneResult(); } for (context.method = method, context.arg = arg;;) { var delegate = context.delegate; if (delegate) { var delegateResult = maybeInvokeDelegate(delegate, context); if (delegateResult) { if (delegateResult === ContinueSentinel) continue; return delegateResult; } } if ("next" === context.method) context.sent = context._sent = context.arg;else if ("throw" === context.method) { if ("suspendedStart" === state) throw state = "completed", context.arg; context.dispatchException(context.arg); } else "return" === context.method && context.abrupt("return", context.arg); state = "executing"; var record = tryCatch(innerFn, self, context); if ("normal" === record.type) { if (state = context.done ? "completed" : "suspendedYield", record.arg === ContinueSentinel) continue; return { value: record.arg, done: context.done }; } "throw" === record.type && (state = "completed", context.method = "throw", context.arg = record.arg); } }; } function maybeInvokeDelegate(delegate, context) { var methodName = context.method, method = delegate.iterator[methodName]; if (undefined === method) return context.delegate = null, "throw" === methodName && delegate.iterator["return"] && (context.method = "return", context.arg = undefined, maybeInvokeDelegate(delegate, context), "throw" === context.method) || "return" !== methodName && (context.method = "throw", context.arg = new TypeError("The iterator does not provide a '" + methodName + "' method")), ContinueSentinel; var record = tryCatch(method, delegate.iterator, context.arg); if ("throw" === record.type) return context.method = "throw", context.arg = record.arg, context.delegate = null, ContinueSentinel; var info = record.arg; return info ? info.done ? (context[delegate.resultName] = info.value, context.next = delegate.nextLoc, "return" !== context.method && (context.method = "next", context.arg = undefined), context.delegate = null, ContinueSentinel) : info : (context.method = "throw", context.arg = new TypeError("iterator result is not an object"), context.delegate = null, ContinueSentinel); } function pushTryEntry(locs) { var entry = { tryLoc: locs[0] }; 1 in locs && (entry.catchLoc = locs[1]), 2 in locs && (entry.finallyLoc = locs[2], entry.afterLoc = locs[3]), this.tryEntries.push(entry); } function resetTryEntry(entry) { var record = entry.completion || {}; record.type = "normal", delete record.arg, entry.completion = record; } function Context(tryLocsList) { this.tryEntries = [{ tryLoc: "root" }], tryLocsList.forEach(pushTryEntry, this), this.reset(!0); } function values(iterable) { if (iterable) { var iteratorMethod = iterable[iteratorSymbol]; if (iteratorMethod) return iteratorMethod.call(iterable); if ("function" == typeof iterable.next) return iterable; if (!isNaN(iterable.length)) { var i = -1, next = function next() { for (; ++i < iterable.length;) if (hasOwn.call(iterable, i)) return next.value = iterable[i], next.done = !1, next; return next.value = undefined, next.done = !0, next; }; return next.next = next; } } return { next: doneResult }; } function doneResult() { return { value: undefined, done: !0 }; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, defineProperty(Gp, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), defineProperty(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, toStringTagSymbol, "GeneratorFunction"), exports.isGeneratorFunction = function (genFun) { var ctor = "function" == typeof genFun && genFun.constructor; return !!ctor && (ctor === GeneratorFunction || "GeneratorFunction" === (ctor.displayName || ctor.name)); }, exports.mark = function (genFun) { return Object.setPrototypeOf ? Object.setPrototypeOf(genFun, GeneratorFunctionPrototype) : (genFun.__proto__ = GeneratorFunctionPrototype, define(genFun, toStringTagSymbol, "GeneratorFunction")), genFun.prototype = Object.create(Gp), genFun; }, exports.awrap = function (arg) { return { __await: arg }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, asyncIteratorSymbol, function () { return this; }), exports.AsyncIterator = AsyncIterator, exports.async = function (innerFn, outerFn, self, tryLocsList, PromiseImpl) { void 0 === PromiseImpl && (PromiseImpl = Promise); var iter = new AsyncIterator(wrap(innerFn, outerFn, self, tryLocsList), PromiseImpl); return exports.isGeneratorFunction(outerFn) ? iter : iter.next().then(function (result) { return result.done ? result.value : iter.next(); }); }, defineIteratorMethods(Gp), define(Gp, toStringTagSymbol, "Generator"), define(Gp, iteratorSymbol, function () { return this; }), define(Gp, "toString", function () { return "[object Generator]"; }), exports.keys = function (val) { var object = Object(val), keys = []; for (var key in object) keys.push(key); return keys.reverse(), function next() { for (; keys.length;) { var key = keys.pop(); if (key in object) return next.value = key, next.done = !1, next; } return next.done = !0, next; }; }, exports.values = values, Context.prototype = { constructor: Context, reset: function reset(skipTempReset) { if (this.prev = 0, this.next = 0, this.sent = this._sent = undefined, this.done = !1, this.delegate = null, this.method = "next", this.arg = undefined, this.tryEntries.forEach(resetTryEntry), !skipTempReset) for (var name in this) "t" === name.charAt(0) && hasOwn.call(this, name) && !isNaN(+name.slice(1)) && (this[name] = undefined); }, stop: function stop() { this.done = !0; var rootRecord = this.tryEntries[0].completion; if ("throw" === rootRecord.type) throw rootRecord.arg; return this.rval; }, dispatchException: function dispatchException(exception) { if (this.done) throw exception; var context = this; function handle(loc, caught) { return record.type = "throw", record.arg = exception, context.next = loc, caught && (context.method = "next", context.arg = undefined), !!caught; } for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i], record = entry.completion; if ("root" === entry.tryLoc) return handle("end"); if (entry.tryLoc <= this.prev) { var hasCatch = hasOwn.call(entry, "catchLoc"), hasFinally = hasOwn.call(entry, "finallyLoc"); if (hasCatch && hasFinally) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } else if (hasCatch) { if (this.prev < entry.catchLoc) return handle(entry.catchLoc, !0); } else { if (!hasFinally) throw new Error("try statement without catch or finally"); if (this.prev < entry.finallyLoc) return handle(entry.finallyLoc); } } } }, abrupt: function abrupt(type, arg) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc <= this.prev && hasOwn.call(entry, "finallyLoc") && this.prev < entry.finallyLoc) { var finallyEntry = entry; break; } } finallyEntry && ("break" === type || "continue" === type) && finallyEntry.tryLoc <= arg && arg <= finallyEntry.finallyLoc && (finallyEntry = null); var record = finallyEntry ? finallyEntry.completion : {}; return record.type = type, record.arg = arg, finallyEntry ? (this.method = "next", this.next = finallyEntry.finallyLoc, ContinueSentinel) : this.complete(record); }, complete: function complete(record, afterLoc) { if ("throw" === record.type) throw record.arg; return "break" === record.type || "continue" === record.type ? this.next = record.arg : "return" === record.type ? (this.rval = this.arg = record.arg, this.method = "return", this.next = "end") : "normal" === record.type && afterLoc && (this.next = afterLoc), ContinueSentinel; }, finish: function finish(finallyLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.finallyLoc === finallyLoc) return this.complete(entry.completion, entry.afterLoc), resetTryEntry(entry), ContinueSentinel; } }, "catch": function _catch(tryLoc) { for (var i = this.tryEntries.length - 1; i >= 0; --i) { var entry = this.tryEntries[i]; if (entry.tryLoc === tryLoc) { var record = entry.completion; if ("throw" === record.type) { var thrown = record.arg; resetTryEntry(entry); } return thrown; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(iterable, resultName, nextLoc) { return this.delegate = { iterator: values(iterable), resultName: resultName, nextLoc: nextLoc }, "next" === this.method && (this.arg = undefined), ContinueSentinel; } }, exports; }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _wrapNativeSuper(Class) { var _cache = typeof Map === "function" ? new Map() : undefined; _wrapNativeSuper = function _wrapNativeSuper(Class) { if (Class === null || !_isNativeFunction(Class)) return Class; if (typeof Class !== "function") { throw new TypeError("Super expression must either be null or a function"); } if (typeof _cache !== "undefined") { if (_cache.has(Class)) return _cache.get(Class); _cache.set(Class, Wrapper); } function Wrapper() { return _construct(Class, arguments, _getPrototypeOf(this).constructor); } Wrapper.prototype = Object.create(Class.prototype, { constructor: { value: Wrapper, enumerable: false, writable: true, configurable: true } }); return _setPrototypeOf(Wrapper, Class); }; return _wrapNativeSuper(Class); }
function _construct(Parent, args, Class) { if (_isNativeReflectConstruct()) { _construct = Reflect.construct.bind(); } else { _construct = function _construct(Parent, args, Class) { var a = [null]; a.push.apply(a, args); var Constructor = Function.bind.apply(Parent, a); var instance = new Constructor(); if (Class) _setPrototypeOf(instance, Class.prototype); return instance; }; } return _construct.apply(null, arguments); }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _isNativeFunction(fn) { return Function.toString.call(fn).indexOf("[native code]") !== -1; }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }
var sdkVersion = "2.0.0";

/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise */

function __rest(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
}
function __awaiter(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function (resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function (resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
}

/** A collection of allowed log types */
var allowLogTypes = ['log', 'debug', 'info', 'error', 'warn'];
/** Current module name */
var moduleName = 'sentry-javascript';
/**
 * @method Console output information
 */
function outputMsg(msg, level) {
  var key = level && allowLogTypes.includes(level) ? level : 'log';
  if (console.hasOwnProperty(key)) {
    console[key]("Module \"".concat(moduleName, "\" ").concat(key, " message => ").concat(msg));
  } else {
    console.log("Module \"".concat(moduleName, "\" debug message => ").concat(msg));
  }
}

/**
 * @method Determine if it is an object data
 */
var isObject = function isObject(data) {
  return _typeof(data) === 'object' && data !== null && !Array.isArray(data);
};

/**
 * @method Object deep merge
 */
function deepMerge(target) {
  // References for tracking objects
  var seen = new WeakSet();
  var merge = function merge(target, source) {
    if (_typeof(target) !== 'object' || _typeof(source) !== 'object') {
      return source;
    }
    if (seen.has(source)) {
      return source;
    }
    seen.add(source);
    var result = Array.isArray(target) ? _toConsumableArray(target) : Object.assign({}, target);
    if (Array.isArray(source)) {
      for (var i = 0; i < source.length; i++) {
        result[i] = i in target ? merge(target[i], source[i]) : source[i];
      }
    } else {
      for (var key in source) {
        var sourceValue = source[key];
        var targetValue = result[key];
        result[key] = _typeof(sourceValue) === 'object' && sourceValue !== null ? _typeof(targetValue) === 'object' && targetValue !== null ? merge(targetValue, sourceValue) : sourceValue : sourceValue;
      }
    }
    seen["delete"](source);
    return result;
  };
  for (var _len = arguments.length, sources = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    sources[_key - 1] = arguments[_key];
  }
  sources.forEach(function (source) {
    target = merge(target, source);
  });
  return target;
}

/** 1KB size */
var SIZE_KB = 1024;
/** 1MB size */
var SIZE_MB = Math.pow(SIZE_KB, 2);
/** 1GB size */
var SIZE_GB = Math.pow(SIZE_KB, 3);
/** Log sending data size limit - 20MB */
var limitSize = 20 * SIZE_MB;
/**
 * @method Get the number of bytes of string data
 */
var byteSize = function byteSize(str) {
  return new Blob([str]).size;
};
/**
 * @method Whether the data size limit is exceeded
 */
var isOversized = function isOversized(str) {
  var size = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : limitSize;
  return byteSize(str) > size;
};
/**
 * @method Get data size (with units)
 */
var getDataSizeString = function getDataSizeString(val) {
  var digits = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  if (typeof val !== 'number' || val <= 0) return '';
  if (val > SIZE_GB) {
    return "".concat((val / SIZE_GB).toFixed(digits), "G");
  } else if (val > SIZE_MB) {
    return "".concat((val / SIZE_MB).toFixed(digits), "M");
  } else if (val > SIZE_KB) {
    return "".concat((val / SIZE_KB).toFixed(digits), "K");
  } else {
    return "".concat(val, "B");
  }
};

/** http status - Bad Request */
var HTTP_STATUS_BAD_REQUEST = 400;
/** http status - Too Many Requests */
var HTTP_STATUS_TOO_MANY_REQUESTS = 429;
/** http status - Internal Server Error */
var HTTP_STATUS_INTERNAL_SERVER_ERROR = 500;
/** http status - Payload Too Large */
var HTTP_STATUS_PAYLOAY_TOO_LARGE = 413;
/** custom status code - Disable Log Upload */
var CUSTOM_STATUS_DISABLE_UPLOAD_LOG = 10001;
/** http request - Maximum number of retries */
var MAX_RETRIES = 1;
/** http request - Delayed retry request time (in ms) */
var RETRY_DELAY = 1000;
/** Deadline for each HTTP attempt, in milliseconds. */
var REQUEST_TIMEOUT = 10000;

// Older browsers without abortable fetch use XMLHttpRequest's native timeout.
function isSupportedFetch() {
  return typeof window.fetch === 'function' && typeof AbortController === 'function';
}

/** Error code prompt messages */
var errorMessages = (_errorMessages = {}, _defineProperty(_errorMessages, HTTP_STATUS_BAD_REQUEST, 'Bad Request'), _defineProperty(_errorMessages, HTTP_STATUS_TOO_MANY_REQUESTS, 'Too Many Requests'), _defineProperty(_errorMessages, HTTP_STATUS_INTERNAL_SERVER_ERROR, 'Internal Server Error'), _defineProperty(_errorMessages, HTTP_STATUS_PAYLOAY_TOO_LARGE, "The current size of the log to be uploaded has exceeded the ".concat(getDataSizeString(limitSize), " limit")), _defineProperty(_errorMessages, CUSTOM_STATUS_DISABLE_UPLOAD_LOG, 'Log uploading is disabled'), _errorMessages);
/**
 * @method Get service error return value
 */
function getInternalServerErrorResponse() {
  var code = HTTP_STATUS_INTERNAL_SERVER_ERROR;
  return {
    code: code,
    data: null,
    message: errorMessages[code]
  };
}
/**
 * @method Get request error return value
 */
function getBadRequestResponse(msg) {
  var code = HTTP_STATUS_BAD_REQUEST;
  return {
    code: code,
    data: null,
    message: msg || errorMessages[code]
  };
}
/**
 * @method Get the return value of the specified error code
 */
function getResponseByCode(code) {
  var msg = errorMessages[code];
  if (msg) {
    return {
      code: code,
      data: null,
      message: msg
    };
  }
  return getBadRequestResponse();
}
/**
 * @method Parse response
 */
function parseResponse(res) {
  return {
    code: 0,
    data: res,
    message: ''
  };
}
// Only expose messages generated by this SDK, never arbitrary response bodies.
var TransportError = /*#__PURE__*/function (_Error) {
  _inherits(TransportError, _Error);
  var _super = _createSuper(TransportError);
  function TransportError(status, message, retryable) {
    var _this;
    _classCallCheck(this, TransportError);
    _this = _super.call(this, message);
    _this.status = status;
    _this.retryable = retryable;
    return _this;
  }
  return _createClass(TransportError);
}(/*#__PURE__*/_wrapNativeSuper(Error));
function parseError(err) {
  if (!(err instanceof TransportError) || !err.status) return getInternalServerErrorResponse();
  return {
    code: err.status,
    data: null,
    message: err.status === 500 ? err.message : errorMessages[err.status] || err.message
  };
}
function sendFetch(_ref) {
  var url = _ref.url,
    headers = _ref.headers,
    payload = _ref.payload;
  return __awaiter(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
    var _this2 = this;
    var controller, received, timer, deadline, transfer;
    return _regeneratorRuntime().wrap(function _callee2$(_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          controller = new AbortController();
          received = false;
          deadline = new Promise(function (_, reject) {
            timer = setTimeout(function () {
              reject(new TransportError(500, received ? 'Response body timed out' : 'Request timed out', !received));
              controller.abort();
            }, REQUEST_TIMEOUT);
          });
          _context2.prev = 3;
          // Keep the deadline active until the body has also been consumed.
          transfer = window.fetch(url, {
            method: 'POST',
            headers: headers,
            body: payload,
            signal: controller.signal
          }).then(function (res) {
            return __awaiter(_this2, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
              var body;
              return _regeneratorRuntime().wrap(function _callee$(_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    // After a 2xx the event may already be stored, even if reading fails.
                    received = true;
                    if (!(res.ok && res.status !== 204)) {
                      _context.next = 7;
                      break;
                    }
                    _context.next = 4;
                    return res.text();
                  case 4:
                    _context.t0 = _context.sent;
                    _context.next = 8;
                    break;
                  case 7:
                    _context.t0 = '';
                  case 8:
                    body = _context.t0;
                    return _context.abrupt("return", {
                      status: res.status,
                      body: body
                    });
                  case 10:
                  case "end":
                    return _context.stop();
                }
              }, _callee);
            }));
          });
          _context2.next = 7;
          return Promise.race([transfer, deadline]);
        case 7:
          return _context2.abrupt("return", _context2.sent);
        case 10:
          _context2.prev = 10;
          _context2.t0 = _context2["catch"](3);
          if (!(_context2.t0 instanceof TransportError)) {
            _context2.next = 14;
            break;
          }
          throw _context2.t0;
        case 14:
          throw new TransportError(500, received ? 'Could not read response body' : 'Network error', !received);
        case 15:
          _context2.prev = 15;
          clearTimeout(timer);
          return _context2.finish(15);
        case 18:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[3, 10, 15, 18]]);
  }));
}
function sendXHR(_ref2) {
  var url = _ref2.url,
    headers = _ref2.headers,
    payload = _ref2.payload;
  return new Promise(function (resolve, reject) {
    var xhr = new XMLHttpRequest();
    xhr.open('POST', url);
    xhr.timeout = REQUEST_TIMEOUT;
    // On timeout/error XHR resets status to zero. Preserve any status we
    // already received so request() can apply its normal HTTP retry policy.
    var status = 0;
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 2) status = xhr.status;
    };
    function interrupted(message) {
      if (status === 204 || status >= 300) {
        resolve({
          status: status,
          body: ''
        });
      } else {
        reject(new TransportError(500, message, !status));
      }
    }
    xhr.ontimeout = function () {
      return interrupted(status ? 'Response body timed out' : 'Request timed out');
    };
    xhr.onabort = function () {
      return reject(new TransportError(500, 'Request aborted', false));
    };
    xhr.onerror = function () {
      return interrupted(status ? 'Could not read response body' : 'Network error');
    };
    xhr.onload = function () {
      return resolve({
        status: xhr.status,
        body: xhr.response
      });
    };
    for (var _i = 0, _Object$keys = Object.keys(headers); _i < _Object$keys.length; _i++) {
      var key = _Object$keys[_i];
      xhr.setRequestHeader(key, headers[key]);
    }
    xhr.send(payload);
  });
}

// Only retry failed transfers and server errors. A successful upload with a
// malformed acknowledgement must not be posted a second time.
function request(options, canRetry) {
  return __awaiter(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
    var send, attempt, _yield$send, status, body, result;
    return _regeneratorRuntime().wrap(function _callee3$(_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          send = isSupportedFetch() ? sendFetch : sendXHR;
          attempt = 0;
        case 2:
          _context3.prev = 2;
          _context3.next = 5;
          return send(options);
        case 5:
          _yield$send = _context3.sent;
          status = _yield$send.status;
          body = _yield$send.body;
          if (!(status < 200 || status >= 300)) {
            _context3.next = 10;
            break;
          }
          throw new TransportError(status, 'HTTP ' + status, !status || status >= 500);
        case 10:
          if (!(status === 204)) {
            _context3.next = 12;
            break;
          }
          return _context3.abrupt("return", null);
        case 12:
          result = void 0;
          _context3.prev = 13;
          result = JSON.parse(body);
          _context3.next = 20;
          break;
        case 17:
          _context3.prev = 17;
          _context3.t0 = _context3["catch"](13);
          throw new TransportError(500, 'Invalid JSON response', false);
        case 20:
          if (!(isObject(result) && Object.keys(result).length === 0)) {
            _context3.next = 22;
            break;
          }
          return _context3.abrupt("return", null);
        case 22:
          if (!(typeof (result === null || result === void 0 ? void 0 : result.id) !== 'string' || !result.id.trim())) {
            _context3.next = 24;
            break;
          }
          throw new TransportError(500, 'Missing event ID in response', false);
        case 24:
          return _context3.abrupt("return", result);
        case 27:
          _context3.prev = 27;
          _context3.t1 = _context3["catch"](2);
          if (!(attempt >= MAX_RETRIES || !(_context3.t1 instanceof TransportError) || !_context3.t1.retryable)) {
            _context3.next = 31;
            break;
          }
          throw _context3.t1;
        case 31:
          _context3.next = 33;
          return new Promise(function (resolve) {
            return setTimeout(resolve, RETRY_DELAY);
          });
        case 33:
          if (canRetry()) {
            _context3.next = 35;
            break;
          }
          throw _context3.t1;
        case 35:
          attempt++;
          _context3.next = 2;
          break;
        case 38:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[2, 27], [13, 17]]);
  }));
}
var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};
var errorStackParserExports = {};
var errorStackParser = {
  get exports() {
    return errorStackParserExports;
  },
  set exports(v) {
    errorStackParserExports = v;
  }
};
var stackframeExports = {};
var stackframe = {
  get exports() {
    return stackframeExports;
  },
  set exports(v) {
    stackframeExports = v;
  }
};
var hasRequiredStackframe;
function requireStackframe() {
  if (hasRequiredStackframe) return stackframeExports;
  hasRequiredStackframe = 1;
  (function (module, exports) {
    (function (root, factory) {
      // Universal Module Definition (UMD) to support AMD, CommonJS/Node.js, Rhino, and browsers.

      /* istanbul ignore next */
      {
        module.exports = factory();
      }
    })(commonjsGlobal, function () {
      function _isNumber(n) {
        return !isNaN(parseFloat(n)) && isFinite(n);
      }
      function _capitalize(str) {
        return str.charAt(0).toUpperCase() + str.substring(1);
      }
      function _getter(p) {
        return function () {
          return this[p];
        };
      }
      var booleanProps = ['isConstructor', 'isEval', 'isNative', 'isToplevel'];
      var numericProps = ['columnNumber', 'lineNumber'];
      var stringProps = ['fileName', 'functionName', 'source'];
      var arrayProps = ['args'];
      var objectProps = ['evalOrigin'];
      var props = booleanProps.concat(numericProps, stringProps, arrayProps, objectProps);
      function StackFrame(obj) {
        if (!obj) return;
        for (var i = 0; i < props.length; i++) {
          if (obj[props[i]] !== undefined) {
            this['set' + _capitalize(props[i])](obj[props[i]]);
          }
        }
      }
      StackFrame.prototype = {
        getArgs: function getArgs() {
          return this.args;
        },
        setArgs: function setArgs(v) {
          if (Object.prototype.toString.call(v) !== '[object Array]') {
            throw new TypeError('Args must be an Array');
          }
          this.args = v;
        },
        getEvalOrigin: function getEvalOrigin() {
          return this.evalOrigin;
        },
        setEvalOrigin: function setEvalOrigin(v) {
          if (v instanceof StackFrame) {
            this.evalOrigin = v;
          } else if (v instanceof Object) {
            this.evalOrigin = new StackFrame(v);
          } else {
            throw new TypeError('Eval Origin must be an Object or StackFrame');
          }
        },
        toString: function toString() {
          var fileName = this.getFileName() || '';
          var lineNumber = this.getLineNumber() || '';
          var columnNumber = this.getColumnNumber() || '';
          var functionName = this.getFunctionName() || '';
          if (this.getIsEval()) {
            if (fileName) {
              return '[eval] (' + fileName + ':' + lineNumber + ':' + columnNumber + ')';
            }
            return '[eval]:' + lineNumber + ':' + columnNumber;
          }
          if (functionName) {
            return functionName + ' (' + fileName + ':' + lineNumber + ':' + columnNumber + ')';
          }
          return fileName + ':' + lineNumber + ':' + columnNumber;
        }
      };
      StackFrame.fromString = function StackFrame$$fromString(str) {
        var argsStartIndex = str.indexOf('(');
        var argsEndIndex = str.lastIndexOf(')');
        var functionName = str.substring(0, argsStartIndex);
        var args = str.substring(argsStartIndex + 1, argsEndIndex).split(',');
        var locationString = str.substring(argsEndIndex + 1);
        if (locationString.indexOf('@') === 0) {
          var parts = /@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(locationString, '');
          var fileName = parts[1];
          var lineNumber = parts[2];
          var columnNumber = parts[3];
        }
        return new StackFrame({
          functionName: functionName,
          args: args || undefined,
          fileName: fileName,
          lineNumber: lineNumber || undefined,
          columnNumber: columnNumber || undefined
        });
      };
      for (var i = 0; i < booleanProps.length; i++) {
        StackFrame.prototype['get' + _capitalize(booleanProps[i])] = _getter(booleanProps[i]);
        StackFrame.prototype['set' + _capitalize(booleanProps[i])] = function (p) {
          return function (v) {
            this[p] = Boolean(v);
          };
        }(booleanProps[i]);
      }
      for (var j = 0; j < numericProps.length; j++) {
        StackFrame.prototype['get' + _capitalize(numericProps[j])] = _getter(numericProps[j]);
        StackFrame.prototype['set' + _capitalize(numericProps[j])] = function (p) {
          return function (v) {
            if (!_isNumber(v)) {
              throw new TypeError(p + ' must be a Number');
            }
            this[p] = Number(v);
          };
        }(numericProps[j]);
      }
      for (var k = 0; k < stringProps.length; k++) {
        StackFrame.prototype['get' + _capitalize(stringProps[k])] = _getter(stringProps[k]);
        StackFrame.prototype['set' + _capitalize(stringProps[k])] = function (p) {
          return function (v) {
            this[p] = String(v);
          };
        }(stringProps[k]);
      }
      return StackFrame;
    });
  })(stackframe);
  return stackframeExports;
}
(function (module, exports) {
  (function (root, factory) {
    // Universal Module Definition (UMD) to support AMD, CommonJS/Node.js, Rhino, and browsers.

    /* istanbul ignore next */
    {
      module.exports = factory(requireStackframe());
    }
  })(commonjsGlobal, function ErrorStackParser(StackFrame) {
    var FIREFOX_SAFARI_STACK_REGEXP = /(^|@)\S+:\d+/;
    var CHROME_IE_STACK_REGEXP = /^\s*at .*(\S+:\d+|\(native\))/m;
    var SAFARI_NATIVE_CODE_REGEXP = /^(eval@)?(\[native code])?$/;
    return {
      /**
       * Given an Error object, extract the most information from it.
       *
       * @param {Error} error object
       * @return {Array} of StackFrames
       */
      parse: function ErrorStackParser$$parse(error) {
        if (typeof error.stacktrace !== 'undefined' || typeof error['opera#sourceloc'] !== 'undefined') {
          return this.parseOpera(error);
        } else if (error.stack && error.stack.match(CHROME_IE_STACK_REGEXP)) {
          return this.parseV8OrIE(error);
        } else if (error.stack) {
          return this.parseFFOrSafari(error);
        } else {
          throw new Error('Cannot parse given Error object');
        }
      },
      // Separate line and column numbers from a string of the form: (URI:Line:Column)
      extractLocation: function ErrorStackParser$$extractLocation(urlLike) {
        // Fail-fast but return locations like "(native)"
        if (urlLike.indexOf(':') === -1) {
          return [urlLike];
        }
        var regExp = /(.+?)(?::(\d+))?(?::(\d+))?$/;
        var parts = regExp.exec(urlLike.replace(/[()]/g, ''));
        return [parts[1], parts[2] || undefined, parts[3] || undefined];
      },
      parseV8OrIE: function ErrorStackParser$$parseV8OrIE(error) {
        var filtered = error.stack.split('\n').filter(function (line) {
          return !!line.match(CHROME_IE_STACK_REGEXP);
        }, this);
        return filtered.map(function (line) {
          if (line.indexOf('(eval ') > -1) {
            // Throw away eval information until we implement stacktrace.js/stackframe#8
            line = line.replace(/eval code/g, 'eval').replace(/(\(eval at [^()]*)|(,.*$)/g, '');
          }
          var sanitizedLine = line.replace(/^\s+/, '').replace(/\(eval code/g, '(').replace(/^.*?\s+/, '');

          // capture and preseve the parenthesized location "(/foo/my bar.js:12:87)" in
          // case it has spaces in it, as the string is split on \s+ later on
          var location = sanitizedLine.match(/ (\(.+\)$)/);

          // remove the parenthesized location from the line, if it was matched
          sanitizedLine = location ? sanitizedLine.replace(location[0], '') : sanitizedLine;

          // if a location was matched, pass it to extractLocation() otherwise pass all sanitizedLine
          // because this line doesn't have function name
          var locationParts = this.extractLocation(location ? location[1] : sanitizedLine);
          var functionName = location && sanitizedLine || undefined;
          var fileName = ['eval', '<anonymous>'].indexOf(locationParts[0]) > -1 ? undefined : locationParts[0];
          return new StackFrame({
            functionName: functionName,
            fileName: fileName,
            lineNumber: locationParts[1],
            columnNumber: locationParts[2],
            source: line
          });
        }, this);
      },
      parseFFOrSafari: function ErrorStackParser$$parseFFOrSafari(error) {
        var filtered = error.stack.split('\n').filter(function (line) {
          return !line.match(SAFARI_NATIVE_CODE_REGEXP);
        }, this);
        return filtered.map(function (line) {
          // Throw away eval information until we implement stacktrace.js/stackframe#8
          if (line.indexOf(' > eval') > -1) {
            line = line.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ':$1');
          }
          if (line.indexOf('@') === -1 && line.indexOf(':') === -1) {
            // Safari eval frames only have function names and nothing else
            return new StackFrame({
              functionName: line
            });
          } else {
            var functionNameRegex = /((.*".+"[^@]*)?[^@]*)(?:@)/;
            var matches = line.match(functionNameRegex);
            var functionName = matches && matches[1] ? matches[1] : undefined;
            var locationParts = this.extractLocation(line.replace(functionNameRegex, ''));
            return new StackFrame({
              functionName: functionName,
              fileName: locationParts[0],
              lineNumber: locationParts[1],
              columnNumber: locationParts[2],
              source: line
            });
          }
        }, this);
      },
      parseOpera: function ErrorStackParser$$parseOpera(e) {
        if (!e.stacktrace || e.message.indexOf('\n') > -1 && e.message.split('\n').length > e.stacktrace.split('\n').length) {
          return this.parseOpera9(e);
        } else if (!e.stack) {
          return this.parseOpera10(e);
        } else {
          return this.parseOpera11(e);
        }
      },
      parseOpera9: function ErrorStackParser$$parseOpera9(e) {
        var lineRE = /Line (\d+).*script (?:in )?(\S+)/i;
        var lines = e.message.split('\n');
        var result = [];
        for (var i = 2, len = lines.length; i < len; i += 2) {
          var match = lineRE.exec(lines[i]);
          if (match) {
            result.push(new StackFrame({
              fileName: match[2],
              lineNumber: match[1],
              source: lines[i]
            }));
          }
        }
        return result;
      },
      parseOpera10: function ErrorStackParser$$parseOpera10(e) {
        var lineRE = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i;
        var lines = e.stacktrace.split('\n');
        var result = [];
        for (var i = 0, len = lines.length; i < len; i += 2) {
          var match = lineRE.exec(lines[i]);
          if (match) {
            result.push(new StackFrame({
              functionName: match[3] || undefined,
              fileName: match[2],
              lineNumber: match[1],
              source: lines[i]
            }));
          }
        }
        return result;
      },
      // Opera 10.65+ Error.stack very similar to FF/Safari
      parseOpera11: function ErrorStackParser$$parseOpera11(error) {
        var filtered = error.stack.split('\n').filter(function (line) {
          return !!line.match(FIREFOX_SAFARI_STACK_REGEXP) && !line.match(/^Error created at/);
        }, this);
        return filtered.map(function (line) {
          var tokens = line.split('@');
          var locationParts = this.extractLocation(tokens.pop());
          var functionCall = tokens.shift() || '';
          var functionName = functionCall.replace(/<anonymous function(: (\w+))?>/, '$2').replace(/\([^)]*\)/g, '') || undefined;
          var argsRaw;
          if (functionCall.match(/\(([^)]*)\)/)) {
            argsRaw = functionCall.replace(/^[^(]+\(([^)]*)\)$/, '$1');
          }
          var args = argsRaw === undefined || argsRaw === '[arguments not available]' ? undefined : argsRaw.split(',');
          return new StackFrame({
            functionName: functionName,
            args: args,
            fileName: locationParts[0],
            lineNumber: locationParts[1],
            columnNumber: locationParts[2],
            source: line
          });
        }, this);
      }
    };
  });
})(errorStackParser);
var ErrorStackParser = errorStackParserExports;

/** Log levels allowed to be set */
var allowLogLevels = ['fatal', 'error', 'warning', 'info', 'debug'];
/** Breadcrumb types allowed to be set */
var allowBreadcrumbTypes = ['default', 'debug', 'error', 'navigation', 'http', 'info', 'query', 'user'];
/** The regular expression of Sentry project version number */
var releaseReg = /^.+@\d+\.\d+\.\d+$/;
var maxBreadcrumbs = 100;
/** Sentry SDK name */
var sdkName = 'sentry.javascript.browser';
/** Sentry SDK basic initialization configuration */
var defaultOptions = {
  dsn: '',
  enabled: true,
  debug: false,
  platform: 'javascript',
  level: 'error',
  serverName: typeof window === 'undefined' ? '' : window.location.hostname,
  environment: 'production',
  envelope: true,
  release: '' // Version number, suggested format my-project-name@1.0.0.
};
var basicOptions = Object.assign({}, defaultOptions);
var initialized = false;
var uploadGeneration = 0;
/** Initialized Sentry scope user basic configuration */
var initUserOptions = {
  ip_address: '{{auto}}' // User ip address, where the default is automatically obtained by the server.
};
/** Sentry scope user configuration */
var userOptions = null;
/** Sentry scope tags configuration */
var tagOptions = {};
/** Sentry scope extra information configuration */
var extraOptions = {};
/** Sentry scope optional log level */
var optionalLevel = '';
/** Sentry scope breadcrumbs configuration */
var breadcrumbRecords = [];
// Without a stable ID there is no safe way to associate two profiles.
function changesAccount(user) {
  if (!userOptions) return false;
  var id = user === null || user === void 0 ? void 0 : user.id;
  var stable = typeof id === 'string' ? id.trim().length > 0 : Number.isFinite(id);
  return !stable || id !== userOptions.id;
}
function setUser(user) {
  if (user !== null && !isObject(user)) {
    basicOptions.debug && outputMsg('setUser expects a user object or null', 'error');
    return;
  }
  var isolated = changesAccount(user);
  if (!user || isolated) {
    clearTagOptions();
    clearExtraOptions();
    clearBreadcrumbs();
  }
  userOptions = user && Object.assign(Object.assign({}, isolated ? null : userOptions), user);
}
/**
 * @method Set tags
 */
function setTag(key, value) {
  if (typeof key !== 'string' || typeof value !== 'string') {
    basicOptions.debug && outputMsg('Method "setTag" must pass two string parameter, please check again!', 'error');
    return;
  }
  tagOptions[key] = value;
}
/**
 * @method Remove Tags
 */
function removeTag(key) {
  if (typeof key !== 'string') {
    basicOptions.debug && outputMsg('The parameter "key" of method "removeTag" must pass a string value, please check again!', 'error');
    return;
  }
  delete tagOptions[key];
}
/**
 * @method Set extra information
 */
function setExtra(key, value) {
  if (typeof key !== 'string') {
    basicOptions.debug && outputMsg('The parameter "key" of method "setExtra" must pass a string value, please check again!', 'error');
    return;
  }
  extraOptions[key] = value;
}
/**
 * @method Remove extra information
 */
function removeExtra(key) {
  if (typeof key !== 'string') {
    basicOptions.debug && outputMsg('The parameter "key" of method "removeExtra" must pass a string value, please check again!', 'error');
    return;
  }
  delete extraOptions[key];
}
/**
 * @method Set log level
 */
function setLevel(level) {
  if (!allowLogLevels.includes(level)) {
    basicOptions.debug && outputMsg('The parameter "level" of method "setLevel" must pass a valid string value, please check again!', 'error');
    return;
  }
  optionalLevel = level;
}
/**
 * @method Add breadcrumb record
 */
function addBreadcrumb(breadcrumb) {
  // Illegal breadcrumb record
  if (!isObject(breadcrumb)) {
    basicOptions.debug && outputMsg('Method "addBreadcrumb" must pass a object value, please check again!', 'error');
    return;
  }
  var _breadcrumb$type = breadcrumb.type,
    type = _breadcrumb$type === void 0 ? 'default' : _breadcrumb$type,
    _breadcrumb$category = breadcrumb.category,
    category = _breadcrumb$category === void 0 ? '' : _breadcrumb$category,
    _breadcrumb$message = breadcrumb.message,
    message = _breadcrumb$message === void 0 ? '' : _breadcrumb$message,
    _breadcrumb$data = breadcrumb.data,
    data = _breadcrumb$data === void 0 ? null : _breadcrumb$data,
    _breadcrumb$level = breadcrumb.level,
    level = _breadcrumb$level === void 0 ? 'info' : _breadcrumb$level,
    _breadcrumb$timestamp = breadcrumb.timestamp,
    timestamp = _breadcrumb$timestamp === void 0 ? new Date().toISOString() : _breadcrumb$timestamp;
  // Illegal type
  if (typeof type !== 'undefined' && (typeof type !== 'string' || !allowBreadcrumbTypes.includes(type))) {
    basicOptions.debug && outputMsg('The option parameter "type" in the method "addBreadcrumb" must be a valid string value, please check again!', 'error');
    return;
  }
  // Illegal category
  if (!['undefined', 'string'].includes(_typeof(category))) {
    basicOptions.debug && outputMsg('The option parameter "category" in the method "addBreadcrumb" must be a string value, please check again!', 'error');
    return;
  }
  // Illegal message
  if (!['undefined', 'string'].includes(_typeof(message))) {
    basicOptions.debug && outputMsg('The option parameter "message" in the method "addBreadcrumb" must be a string value, please check again!', 'error');
    return;
  }
  // Illegal data
  if (!['undefined', 'object'].includes(_typeof(data))) {
    basicOptions.debug && outputMsg('The option parameter "data" in the method "addBreadcrumb" must be a object value, please check again!', 'error');
    return;
  }
  // Illegal level
  if (typeof level !== 'undefined' && (typeof level !== 'string' || !allowLogLevels.includes(level))) {
    basicOptions.debug && outputMsg('The option parameter "level" in the method "addBreadcrumb" must be a valid string value, please check again!', 'error');
    return;
  }
  // Illegal timestamp
  if (!['undefined', 'string', 'number'].includes(_typeof(timestamp))) {
    basicOptions.debug && outputMsg('The option parameter "timestamp" in the method "addBreadcrumb" must be a valid string or number value, please check again!', 'error');
    return;
  }
  if (breadcrumbRecords.length >= maxBreadcrumbs) breadcrumbRecords.shift();
  breadcrumbRecords.push({
    type: type,
    category: category,
    message: message,
    data: data,
    level: level,
    timestamp: timestamp
  });
}
/**
 * @method Clear scope tag configuration
 */
function clearTagOptions() {
  tagOptions = {};
}
/**
 * @method Clear scope extra configuration
 */
function clearExtraOptions() {
  extraOptions = {};
}
/**
 * @method Clear scope log level
 */
function clearLevel() {
  optionalLevel = '';
}
/**
 * @method Clear scope breadcrumbs configuration
 */
function clearBreadcrumbs() {
  breadcrumbRecords = [];
}
/**
 * @method Clear all scope configurations
 */
function clear() {
  // Clear scope log level
  clearLevel();
  // Clear scope user configuration
  userOptions = null;
  // Clear scope tag configuration
  clearTagOptions();
  // Clear scope extra configuration
  clearExtraOptions();
  // Clear scope breadcrumbs configuration
  clearBreadcrumbs();
}
/**
 * @method Using the global scope
 */
function configureScope(callback) {
  if (typeof callback !== 'function') {
    basicOptions.debug && outputMsg('Method "configureScope" must pass a function value on parameter "callback", please check again!', 'error');
    return;
  }
  var scope = {
    setUser: setUser,
    setTag: setTag,
    removeTag: removeTag,
    setExtra: setExtra,
    removeExtra: removeExtra,
    setLevel: setLevel,
    addBreadcrumb: addBreadcrumb,
    clearBreadcrumbs: clearBreadcrumbs,
    clear: clear
  };
  callback(scope);
}
/**
 * @method Initializing Sentry SDK
 */
function init(options) {
  var dsn = isObject(options) && typeof options.dsn === 'string' ? options.dsn : '';
  var parsed = parseDSN(dsn);
  // Restoring the original DSN or re-enabling uploads must not revive old retries.
  if (!parsed || basicOptions.dsn !== dsn || options.enabled === false) uploadGeneration++;
  // Scope set before the first init is allowed. Scope set during an invalid
  // configuration cannot be attributed to the next project.
  if (initialized && basicOptions.dsn !== dsn) {
    clear();
    basicOptions = Object.assign(Object.assign({}, defaultOptions), {
      enabled: basicOptions.enabled
    });
  }
  initialized = true;
  // An invalid reconfiguration must not keep sending to the previous project.
  basicOptions.dsn = parsed ? dsn : '';
  if (!parsed) {
    if ((options === null || options === void 0 ? void 0 : options.enabled) === false) basicOptions.enabled = false;
    basicOptions.debug && outputMsg('Please provide a valid Sentry DSN', 'error');
    return;
  }
  apiOptions = parsed;
  // Valid enabled parameter value
  if (typeof options.enabled === 'boolean') {
    basicOptions.enabled = options.enabled;
  }
  // Valid envelope parameter value
  if (typeof options.envelope === 'boolean') {
    basicOptions.envelope = options.envelope;
  }
  // Valid debug parameter value
  if (typeof options.debug === 'boolean') {
    basicOptions.debug = options.debug;
  }
  // Valid environment parameter value
  if (typeof options.environment === 'string') {
    basicOptions.environment = options.environment;
  }
  // The verification of release optional parameter value
  if (typeof options.release === 'string') {
    // Valid release parameter value
    if (!releaseReg.test(options.release)) {
      basicOptions.debug && outputMsg('The option parameter "release" in the method "init" must be a string in the format "my-project-name@1.0.0", please check again!', 'error');
      return;
    }
    basicOptions.release = options.release;
  }
}
var apiOptions;
function parseDSN(dsn) {
  try {
    var url = new URL(dsn);
    var path = url.pathname.replace(/\/+$/, '');
    var prefix = path.slice(0, path.lastIndexOf('/') + 1);
    var projectId = path.slice(prefix.length);
    if (!['http:', 'https:'].includes(url.protocol) || !url.username || !/^[\w-]+$/.test(projectId) || url.search || url.hash) return null;
    return {
      uri: url.origin + prefix + 'api/',
      publicKey: decodeURIComponent(url.username),
      projectId: projectId
    };
  } catch (_a) {
    return null;
  }
}
function getAPIAddress() {
  var key = basicOptions.envelope ? 'envelope' : 'store';
  var _apiOptions = apiOptions,
    uri = _apiOptions.uri,
    publicKey = _apiOptions.publicKey,
    projectId = _apiOptions.projectId;
  return "".concat(uri).concat(projectId, "/").concat(key, "/?sentry_version=7&sentry_client=").concat(sdkName, "/").concat(sdkVersion, "&sentry_key=").concat(encodeURIComponent(publicKey));
}
// Both protocols must apply the same identity and default request policy.
function getContext(_ref3) {
  var user = _ref3.user,
    request = _ref3.request,
    tags = _ref3.tags,
    extra = _ref3.extra,
    breadcrumbs = _ref3.breadcrumbs;
  var isolated = user !== undefined && changesAccount(user);
  var page = new URL(window.location.href);
  return {
    user: Object.assign(Object.assign(Object.assign({}, initUserOptions), isolated ? null : userOptions), user),
    request: deepMerge({
      method: 'GET',
      url: page.origin + page.pathname
    }, request || {}),
    tags: Object.assign(Object.assign({}, isolated ? {} : tagOptions), tags),
    extra: deepMerge(isolated ? {} : extraOptions, extra || {}),
    breadcrumbs: Array.isArray(breadcrumbs) && breadcrumbs.length ? breadcrumbs : isolated ? [] : breadcrumbRecords
  };
}
// Keep integer precision in custom context without modifying the caller's data.
function serializeEvent(event) {
  return JSON.stringify(event, function (_, value) {
    return typeof value === 'bigint' ? String(value) : value;
  });
}
/**
 * @method Get store interface request configuration
 */
function getStoreOptions(options) {
  // Constructing request headers
  var headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  };
  // Deconstruct configuration items that need to be handled independently
  var user = options.user,
    request = options.request,
    tags = options.tags,
    extra = options.extra,
    breadcrumbs = options.breadcrumbs,
    level = options.level,
    restOptions = __rest(options
    // Constructing target request data
    , ["user", "request", "tags", "extra", "breadcrumbs", "level"]);
  // Constructing target request data
  var payload = Object.assign(Object.assign(Object.assign({
    platform: basicOptions.platform,
    level: typeof level === 'string' && allowLogLevels.includes(level) ? level : optionalLevel || basicOptions.level,
    server_name: basicOptions.serverName,
    environment: basicOptions.environment,
    release: basicOptions.release,
    timestamp: new Date().toISOString()
  }, getContext({
    user: user,
    request: request,
    tags: tags,
    extra: extra,
    breadcrumbs: breadcrumbs
  })), {
    sdk: {
      name: sdkName,
      version: sdkVersion
    }
  }), restOptions);
  return {
    url: getAPIAddress(),
    headers: headers,
    payload: serializeEvent(payload)
  };
}
/**
 * @method Get envelope interface request configuration
 * @document https://develop.sentry.dev/sdk/envelopes/#serialization-format
 */
function getEnvelopeOptions(options) {
  // Deconstruct configuration items that need to be handled independently
  var user = options.user,
    request = options.request,
    tags = options.tags,
    extra = options.extra,
    breadcrumbs = options.breadcrumbs,
    _options$type = options.type,
    type = _options$type === void 0 ? 'event' : _options$type,
    level = options.level,
    _options$event_id = options.event_id,
    event_id = _options$event_id === void 0 ? '' : _options$event_id,
    restOptions = __rest(options, ["user", "request", "tags", "extra", "breadcrumbs", "type", "level", "event_id"]);
  var headers = {};
  // Constructing target request data
  var targetPayload = Object.assign(Object.assign({
    platform: basicOptions.platform,
    level: typeof level === 'string' && allowLogLevels.includes(level) ? level : optionalLevel || basicOptions.level,
    server_name: basicOptions.serverName,
    environment: basicOptions.environment,
    release: basicOptions.release,
    type: type
  }, getContext({
    user: user,
    request: request,
    tags: tags,
    extra: extra,
    breadcrumbs: breadcrumbs
  })), restOptions);
  var payloadHeaders = Object.assign({
    sent_at: new Date().toISOString(),
    sdk: {
      name: sdkName,
      version: sdkVersion
    }
  }, event_id && {
    event_id: event_id
  });
  var payloadItem = {
    type: type
  };
  var payload = JSON.stringify(payloadHeaders) + '\n' + JSON.stringify(payloadItem) + '\n' + serializeEvent(targetPayload) + '\n';
  return {
    url: getAPIAddress(),
    headers: headers,
    payload: payload
  };
}
// Sentry expects a lowercase UUIDv4 without dashes.
function createEventId() {
  var bytes = new Uint8Array(16);
  try {
    window.crypto.getRandomValues(bytes);
  } catch (_a) {
    // Keep reporting in older browsers. These IDs are for correlation only.
    for (var i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  bytes[6] = bytes[6] & 0x0f | 0x40;
  bytes[8] = bytes[8] & 0x3f | 0x80;
  var hex = '0123456789abcdef';
  var id = '';
  for (var _i2 = 0; _i2 < bytes.length; _i2++) {
    id += hex[bytes[_i2] >> 4] + hex[bytes[_i2] & 0x0f];
  }
  return id;
}
/**
 * @method Upload logs to the server
 */
function uploadLog(options) {
  return __awaiter(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
    var generation, requestOptions, event, res;
    return _regeneratorRuntime().wrap(function _callee4$(_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          generation = uploadGeneration;
          _context4.prev = 1;
          // Serialize once per capture so all attempts carry the same ID.
          event = options.event_id === undefined ? Object.assign(Object.assign({}, options), {
            event_id: createEventId()
          }) : options;
          requestOptions = basicOptions.envelope ? getEnvelopeOptions(event) : getStoreOptions(event);
          _context4.next = 9;
          break;
        case 6:
          _context4.prev = 6;
          _context4.t0 = _context4["catch"](1);
          return _context4.abrupt("return", getBadRequestResponse('Could not serialize event'));
        case 9:
          if (!isOversized(requestOptions.payload)) {
            _context4.next = 13;
            break;
          }
          res = getResponseByCode(HTTP_STATUS_PAYLOAY_TOO_LARGE);
          basicOptions.debug && outputMsg(res.message, 'error');
          return _context4.abrupt("return", Promise.resolve(res));
        case 13:
          return _context4.abrupt("return", request(requestOptions, function () {
            return generation === uploadGeneration;
          }).then(parseResponse)["catch"](parseError));
        case 14:
        case "end":
          return _context4.stop();
      }
    }, _callee4, null, [[1, 6]]);
  }));
}
/**
 * @method Capture message
 * @document basic options => https://develop.sentry.dev/sdk/event-payloads
 * @document message options => https://develop.sentry.dev/sdk/event-payloads/message/
 */
function captureMessage(message, options) {
  // If dsn is not configured, uploading is disabled
  if (!basicOptions.dsn) {
    var errMsg = 'Please check if the "init" method was called!';
    basicOptions.debug && outputMsg(errMsg, 'error');
    return Promise.resolve(getBadRequestResponse(errMsg));
  }
  // Disable uploading logs
  if (!basicOptions.enabled) {
    var res = getResponseByCode(CUSTOM_STATUS_DISABLE_UPLOAD_LOG);
    basicOptions.debug && outputMsg(res.message, 'warn');
    return Promise.resolve(res);
  }
  // Illegal information data
  if (typeof message !== 'string' || message === '') {
    var _errMsg = 'Method "captureMessage" must pass a valid string value on parameter "message", please check again!';
    basicOptions.debug && outputMsg(_errMsg, 'error');
    return Promise.resolve(getBadRequestResponse(_errMsg));
  }
  // Preset configuration
  var presetOptions = {
    level: optionalLevel || 'info'
  };
  // If there is no optional configuration, send directly data.
  if (typeof options === 'undefined') {
    // upload log
    return uploadLog(Object.assign({
      message: message
    }, presetOptions));
  }
  // If there is an optional configuration item and it is a string, confirm that it is the correct log level configuration.
  if (typeof options === 'string') {
    // If log level is allowed to be set, update the configuration.
    if (allowLogLevels.includes(options)) {
      presetOptions.level = options;
    }
    // upload log
    return uploadLog(Object.assign({
      message: message
    }, presetOptions));
  }
  // Illegal configuration parameter
  if (!isObject(options)) {
    var _errMsg2 = 'Method "captureMessage" must pass a string or object value on parameter "options", please check again!';
    basicOptions.debug && outputMsg(_errMsg2, 'error');
    return Promise.resolve(getBadRequestResponse(_errMsg2));
  }
  // If an optional configuration item exists, the message parameter is handled specially.
  var _options$message = options.message,
    msg = _options$message === void 0 ? message : _options$message,
    restOptions = __rest(options
    // upload log
    , ["message"]);
  // upload log
  return uploadLog(Object.assign(Object.assign({
    message: msg
  }, presetOptions), restOptions));
}
/**
 * @method Capture exception
 */
function captureException(err, options) {
  // If dsn is not configured, uploading is disabled
  if (!basicOptions.dsn) {
    var errMsg = 'Please check if the "init" method was called!';
    basicOptions.debug && outputMsg(errMsg, 'error');
    return Promise.resolve(getBadRequestResponse(errMsg));
  }
  // Disable uploading logs
  if (!basicOptions.enabled) {
    var res = getResponseByCode(CUSTOM_STATUS_DISABLE_UPLOAD_LOG);
    basicOptions.debug && outputMsg(res.message, 'warn');
    return Promise.resolve(res);
  }
  // Illegal err parameter value
  if (_typeof(err) !== 'object' || !(err instanceof Error)) {
    var _errMsg3 = 'Method "captureException" must pass a stantard instance of Error class on parameter "err", please check again!';
    basicOptions.debug && outputMsg(_errMsg3, 'error');
    return Promise.resolve(getBadRequestResponse(_errMsg3));
  }
  // Some browsers and manually created errors provide no parseable stack.
  var stackFrames;
  try {
    stackFrames = ErrorStackParser.parse(err);
  } catch (_a) {
    stackFrames = [];
  }
  var frames = [];
  // Formatting stack information if a stack exists
  if (stackFrames.length > 0) {
    frames = stackFrames.map(function (item) {
      var filename = (item.fileName || '').split(/[?#]/)[0];
      return {
        "function": item.functionName || '',
        filename: filename,
        abs_path: filename,
        lineno: item.lineNumber,
        colno: item.columnNumber,
        in_app: true
      };
    });
  }
  var exceptionOption = {
    values: [Object.assign({
      type: err.name,
      value: err.message
    }, frames.length > 0 && {
      stacktrace: {
        frames: frames
      }
    })]
  };
  // If there is no optional configuration, send directly data.
  if (typeof options === 'undefined') {
    // upload log
    return uploadLog({
      exception: exceptionOption
    });
  }
  // Illegal configuration parameter
  if (!isObject(options)) {
    var _errMsg4 = 'Method "captureException" must pass a object value on parameter "options", please check again!';
    basicOptions.debug && outputMsg(_errMsg4, 'error');
    return Promise.resolve(getBadRequestResponse(_errMsg4));
  }
  // If an optional configuration item exists, the exception parameter is handled specially.
  var _options$exception = options.exception,
    exception = _options$exception === void 0 ? {} : _options$exception,
    restOptions = __rest(options
    // upload log
    , ["exception"]);
  // upload log
  return uploadLog(Object.assign({
    exception: Object.assign(Object.assign({}, exceptionOption), exception)
  }, restOptions));
}
exports.captureException = captureException;
exports.captureMessage = captureMessage;
exports.configureScope = configureScope;
exports.init = init;
