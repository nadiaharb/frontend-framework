// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles
parcelRequire = (function (modules, cache, entry, globalName) {
  // Save the require from previous bundle to this closure if any
  var previousRequire = typeof parcelRequire === 'function' && parcelRequire;
  var nodeRequire = typeof require === 'function' && require;

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire = typeof parcelRequire === 'function' && parcelRequire;
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error('Cannot find module \'' + name + '\'');
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = cache[name] = new newRequire.Module(name);

      modules[name][0].call(module.exports, localRequire, module, module.exports, this);
    }

    return cache[name].exports;

    function localRequire(x){
      return newRequire(localRequire.resolve(x));
    }

    function resolve(x){
      return modules[name][1][x] || x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [function (require, module) {
      module.exports = exports;
    }, {}];
  };

  var error;
  for (var i = 0; i < entry.length; i++) {
    try {
      newRequire(entry[i]);
    } catch (e) {
      // Save first error but execute all entries
      if (!error) {
        error = e;
      }
    }
  }

  if (entry.length) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(entry[entry.length - 1]);

    // CommonJS
    if (typeof exports === "object" && typeof module !== "undefined") {
      module.exports = mainExports;

    // RequireJS
    } else if (typeof define === "function" && define.amd) {
     define(function () {
       return mainExports;
     });

    // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }

  // Override the current require with this new one
  parcelRequire = newRequire;

  if (error) {
    // throw error from earlier, _after updating parcelRequire_
    throw error;
  }

  return newRequire;
})({"dom/createElem.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createElement = createElement;
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// It takes a tagName to specify the HTML element type ( 'div', 'span') and an 
//optional object containing attrs (props:(for example id, class,etc) and events(onClick, onSubmit...))
// and children (nested child elements).
// It returns an object representing the virtual DOM structure, including 
//the element type, attributes, and children, 
//which can then be used for rendering or updating the actual DOM.
function createElement(tagName) {
  var _ref = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
    _ref$attrs = _ref.attrs,
    attrs = _ref$attrs === void 0 ? {} : _ref$attrs,
    _ref$events = _ref.events,
    events = _ref$events === void 0 ? {} : _ref$events,
    _ref$children = _ref.children,
    children = _ref$children === void 0 ? [] : _ref$children;
  // Normalize children so that strings and numbers are wrapped as text nodes
  if (!Array.isArray(children)) {
    children = [children]; // Wrap single child in an array
  }
  children = children.map(function (child) {
    return typeof child === 'string' || typeof child === 'number' ? createTextElement(child) // If the child is a string or number, wrap it
    : child;
  });

  // Return the virtual DOM structure
  return {
    tagName: tagName,
    attrs: processAttributes(attrs),
    events: events,
    children: children
  };
}

// Helper function to create text nodes
function createTextElement(text) {
  return {
    tagName: 'TEXT_NODE',
    textContent: String(text)
  };
}

// Helper function to handle attributes normalization (e.g., merging class names)
function processAttributes(attrs) {
  var processedAttrs = _objectSpread({}, attrs);

  // Handle 'class' or 'className' merging
  if (attrs.className || attrs.class) {
    processedAttrs.className = [attrs.className, attrs.class].filter(Boolean).join(' ');
    delete processedAttrs.class; // Remove legacy 'class' if it's there
  }

  // Handle 'style' object to string conversion
  if (attrs.style && _typeof(attrs.style) === 'object') {
    processedAttrs.style = Object.entries(attrs.style).map(function (_ref2) {
      var _ref3 = _slicedToArray(_ref2, 2),
        key = _ref3[0],
        value = _ref3[1];
      return "".concat(kebabCase(key), ": ").concat(value);
    }).join('; ');
  }
  return processedAttrs;
}

// Helper function to convert camelCase to kebab-case for CSS styles
function kebabCase(str) {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}
},{}],"dom/render.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.render = render;
exports.renderElem = renderElem;
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
//here we call renderElem if node type is element, 
//and if its type text we just return real DOM of that type
//There are 4 node types but i used only 2. We can add all of them if needed.
// 17-09 added support for all Node use cases. This is a placeholder until any potentially more efficient logic is applied to alleviate any potential concerns.
function render(vNode) {
  // Handle null or undefined virtual nodes
  if (!vNode) {
    return document.createTextNode(''); // Return an empty text node for null/undefined
  }

  // Handle text nodes (strings)
  if (typeof vNode === 'string') {
    return document.createTextNode(vNode); // Create and return a text node
  }
  if (vNode.tagName === 'TEXT_NODE' && vNode.textContent) {
    return document.createTextNode(vNode.textContent); // Handle explicit text node
  }

  // Handle virtual DOM elements (which are represented as objects)
  if (_typeof(vNode) === 'object' && vNode.tagName) {
    return renderElem(vNode); // Render virtual DOM elements
  }

  // Fallback for unsupported types
  console.warn('Unsupported vNode type:', vNode);
  return document.createTextNode(''); // Fallback to an empty text node
}

//creates and returns a real DOM element based on the provided virtual DOM description
//so we can see it on the page.(virtual DOM we can for example console.log but it never rendered on page)
//so this function will return a real DOM based on provided virtual one
function renderElem(_ref) {
  var tagName = _ref.tagName,
    _ref$attrs = _ref.attrs,
    attrs = _ref$attrs === void 0 ? {} : _ref$attrs,
    _ref$children = _ref.children,
    children = _ref$children === void 0 ? [] : _ref$children;
  if (!tagName) return document.createTextNode(''); // Handle case where tagName is missing

  var $el = document.createElement(tagName);

  // Separate attributes into props and events
  var _attrs$props = attrs.props,
    props = _attrs$props === void 0 ? {} : _attrs$props,
    _attrs$events = attrs.events,
    events = _attrs$events === void 0 ? {} : _attrs$events;

  // Set properties and attributes (props)
  for (var _i = 0, _Object$entries = Object.entries(props); _i < _Object$entries.length; _i++) {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
      key = _Object$entries$_i[0],
      value = _Object$entries$_i[1];
    if (key in $el) {
      $el[key] = value;
    } else {
      $el.setAttribute(key, value);
    }
  }

  // Set event listeners (events)
  for (var _i2 = 0, _Object$entries2 = Object.entries(events); _i2 < _Object$entries2.length; _i2++) {
    var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i2], 2),
      _key = _Object$entries2$_i[0],
      _value = _Object$entries2$_i[1];
    if (_key.startsWith('on')) {
      var eventType = _key.substring(2).toLowerCase();
      $el.addEventListener(eventType, _value);
    } else {
      // likely unnecessary
      $el.setAttribute(_key, _value);
    }
  }

  // Set children
  var _iterator = _createForOfIteratorHelper(children),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var child = _step.value;
      var $child = render(child);
      $el.appendChild($child);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return $el;
}
},{}],"eventSysytem/unmount.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.unmount = unmount;
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function unmount(vNode) {
  var _vNode$attrs$props2;
  console.log("Unmounting");
  // Check if the virtual node exists
  if (!vNode) return;

  // If the node has children, recursively unmount them
  if (vNode.attrs && vNode.attrs.children && Array.isArray(vNode.attrs.children)) {
    vNode.attrs.children.forEach(function (child) {
      unmount(child); // Unmount each child node recursively
    });
  }

  // If the node has event listeners, remove them
  if (vNode.attrs && vNode.attrs.events) {
    var _vNode$attrs$props;
    var $el = document.getElementById((_vNode$attrs$props = vNode.attrs.props) === null || _vNode$attrs$props === void 0 ? void 0 : _vNode$attrs$props.id);
    if ($el) {
      Object.entries(vNode.attrs.events).forEach(function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          eventType = _ref2[0],
          handler = _ref2[1];
        var event = eventType.replace(/^on/, '').toLowerCase();
        $el.removeEventListener(event, handler); // Remove the attached event listener
      });
    }
  }

  // Finally, remove the DOM node itself if it exists
  var $node = document.getElementById((_vNode$attrs$props2 = vNode.attrs.props) === null || _vNode$attrs$props2 === void 0 ? void 0 : _vNode$attrs$props2.id);
  if ($node && $node.parentNode) {
    $node.parentNode.removeChild($node);
  }
}
},{}],"dom/diff.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.diff = diff;
var _unmount = require("../eventSysytem/unmount");
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
//This is probably the core of the framework
//I recommend to watch this video  >>>> https://dev.to/ycmjason/building-a-simple-virtual-dom-from-scratch-3d05 
//it helped me to understand whats is going on more than a book)))

//generates a list of patches(changes) to update 
//the attributes and event listeners of a DOM node based on differences between old and new attributes
//updating class,id ,style, etc.. and onclick, onSubmit, onInput listeners
var diffAttrs = function diffAttrs(oldAttrs, newAttrs) {
  var patches = [];
  var oldProps = oldAttrs.props || {};
  var newProps = newAttrs.props || {};
  var oldEvents = oldAttrs.events || {};
  var newEvents = newAttrs.events || {};

  // Set new props (regular attributes)
  var _loop = function _loop() {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
      k = _Object$entries$_i[0],
      v = _Object$entries$_i[1];
    if (oldProps[k] !== v) {
      patches.push(function ($node) {
        $node.setAttribute(k, v);
        return $node;
      });
    }
  };
  for (var _i = 0, _Object$entries = Object.entries(newProps); _i < _Object$entries.length; _i++) {
    _loop();
  }
  // Remove old props
  var _loop2 = function _loop2(k) {
    if (!(k in newProps)) {
      patches.push(function ($node) {
        $node.removeAttribute(k);
        return $node;
      });
    }
  };
  for (var k in oldProps) {
    _loop2(k);
  }

  // Set new event listeners
  var _loop3 = function _loop3() {
    var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i2], 2),
      k = _Object$entries2$_i[0],
      v = _Object$entries2$_i[1];
    patches.push(function ($node) {
      var eventType = k.toLowerCase().replace(/^on/, ''); // 'onClick' -> 'click'
      if (oldEvents[k]) {
        $node.removeEventListener(eventType, oldEvents[k]); // Remove old listener
      }
      $node.addEventListener(eventType, v); // Add new listener
      return $node;
    });
  };
  for (var _i2 = 0, _Object$entries2 = Object.entries(newEvents); _i2 < _Object$entries2.length; _i2++) {
    _loop3();
  }

  // Remove old event listeners
  var _loop4 = function _loop4(_k) {
    if (!(_k in newEvents)) {
      patches.push(function ($node) {
        var eventType = _k.toLowerCase().replace(/^on/, '');
        $node.removeEventListener(eventType, oldEvents[_k]); // Remove old event listener
        return $node;
      });
    }
  };
  for (var _k in oldEvents) {
    _loop4(_k);
  }
  return function ($node) {
    for (var _i3 = 0, _patches = patches; _i3 < _patches.length; _i3++) {
      var patch = _patches[_i3];
      patch($node);
    }
    return $node;
  };
};
////compares two lists of virtual children (old and new) and generates a 
//list of patches to update the actual DOM nodes
var diffChildren = function diffChildren(oldVChildren, newVChildren) {
  var childrenPatches = [];
  var _iterator = _createForOfIteratorHelper(zip(oldVChildren, newVChildren)),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _slicedToArray(_step.value, 2),
        oldChild = _step$value[0],
        newChild = _step$value[1];
      childrenPatches.push(diff(oldChild, newChild));
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  var additionalPatches = [];
  var _iterator2 = _createForOfIteratorHelper(newVChildren.slice(oldVChildren.length)),
    _step2;
  try {
    var _loop5 = function _loop5() {
      var additionalChild = _step2.value;
      additionalPatches.push(function ($node) {
        $node.appendChild(render(additionalChild));
        return $node;
      });
    };
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      _loop5();
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return function ($parent) {
    var _iterator3 = _createForOfIteratorHelper(zip(childrenPatches, $parent.childNodes)),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var _step3$value = _slicedToArray(_step3.value, 2),
          _patch = _step3$value[0],
          child = _step3$value[1];
        _patch(child);
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    for (var _i4 = 0, _additionalPatches = additionalPatches; _i4 < _additionalPatches.length; _i4++) {
      var patch = _additionalPatches[_i4];
      patch($parent);
    }
    return $parent;
  };
};

//compute the differences between an old virtual node (vOldNode) and a new virtual node 
//(vNewNode), and then generate the necessary patches to update the actual DOM.
//so we dont need to re-render the whole page, we re-rendering only whatever changed
function diff(vOldNode, vNewNode) {
  return function ($node) {
    // Check if we're at the root element
    var isRootElement = $node.id === 'app';

    // If the new virtual node is undefined, remove the node
    if (vNewNode === undefined) {
      return function ($node) {
        if (!isRootElement) {
          // Call unmount for the old node before removing it
          (0, _unmount.unmount)(vOldNode);
          $node.remove();
        }
        return undefined;
      };
    }

    // Handle string nodes (text nodes)
    if (typeof vOldNode === 'string' || typeof vNewNode === 'string' ||
    // Added logic for TEXT_NODE handling
    vOldNode.tagName === 'TEXT_NODE' || vNewNode.tagName === 'TEXT_NODE') {
      if (vOldNode !== vNewNode) {
        return function ($node) {
          var $newNode = render(vNewNode);
          if (!isRootElement) {
            (0, _unmount.unmount)(vOldNode);
            $node.replaceWith($newNode);
          }
          return isRootElement ? $node : $newNode;
        };
      } else {
        return function ($node) {
          return undefined;
        };
      }
    }

    // If the tag names differ, replace the whole node
    if (vOldNode.tagName !== vNewNode.tagName && !isRootElement) {
      return function ($node) {
        var $newNode = render(vNewNode);
        (0, _unmount.unmount)(vOldNode);
        $node.replaceWith($newNode);
        return $newNode;
      };
    }

    // Patch attributes and children
    var patchAttrs = diffAttrs(vOldNode.attrs, vNewNode.attrs);
    var patchChildren = diffChildren(vOldNode.children, vNewNode.children);

    // Apply patches to the existing node without replacing it
    return function ($node) {
      // Apply attribute patches
      patchAttrs($node);

      // Apply child patches
      patchChildren($node);
      return $node;
    };
  };
}

//utils
//just a helper function
var zip = function zip(xs, ys) {
  var zipped = [];
  for (var i = 0; i < Math.min(xs.length, ys.length); i++) {
    zipped.push([xs[i], ys[i]]);
  }
  return zipped;
};
},{"../eventSysytem/unmount":"eventSysytem/unmount.js"}],"eventSysytem/mount.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.mount = mount;
//this function used for initial render 
function mount($node, $target) {
  // $node is the new element to be mounted
  // $target is the current root element
  $target.innerHTML = ''; // Clear the content of the target element
  $target.appendChild($node); // Append the new node to the root element
  return $node; // Return the newly mounted node
}
},{}],"eventSysytem/eventDelegator.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createEventDelegator = createEventDelegator;
// Event Delegator Function
//It attaches event listeners (click, input, submit) 
//to a root element and delegates events to find and execute the
// appropriate event handlers defined on child elements. AS PER SPEC
function createEventDelegator(rootEl) {
  // Define event types you want to handle
  var events = ['click', 'input', 'submit']; // Add more events as needed

  // Register event listeners for each event type
  events.forEach(function (eventType) {
    rootEl.addEventListener(eventType, handleEvent);
  });
  function handleEvent(event) {
    var target = event.target;

    // Traverse up to find an element with an event handler
    while (target) {
      var handler = target["on".concat(event.type)];
      if (handler) {
        // Execute the event handler
        handler(event);

        // Optionally, prevent default behavior or stop propagation
        if (event.defaultPrevented) return;

        // Stop further event propagation
        event.stopPropagation();
        return;
      }
      target = target.parentNode; // Move up to the parent element
    }
  }
}
},{}],"eventSysytem/renderApp.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.renderApp = renderApp;
exports.setRootComponent = setRootComponent;
var _render = require("../dom/render");
var _diff = require("../dom/diff");
var _mount = require("../eventSysytem/mount");
var _eventDelegator = require("./eventDelegator");
//import { App } from "../test";

// Render the app to the DOM
var currentVNode = null; // Current Virtual DOM

// Main render function
//rendering or re-rendering the application’s user interface based on changes in the virtual DOM and the current URL
var rootComponent = null; // Variable to hold the user-defined root component

// Function to set the root component
function setRootComponent(component) {
  rootComponent = component;
}

// Main render function
function renderApp() {
  var $rootEl = document.getElementById("app");
  if (!$rootEl) {
    console.error("Root element not found.");
    return;
  }
  if (!rootComponent) {
    console.error("Root component is not defined.");
    return;
  }

  // Get the current URL path and query parameters
  var path = window.location.pathname || '/';
  var queryParams = new URLSearchParams(window.location.search);

  // Create a new virtual DOM node with parameters
  var newVNode = rootComponent({
    path: path,
    queryParams: queryParams
  });
  if (currentVNode) {
    console.log("Updating existing virtual DOM");
    var patch = (0, _diff.diff)(currentVNode, newVNode);
    if (typeof patch === 'function') {
      $rootEl = patch($rootEl);
    } else {
      console.error("Patch function is not defined.");
    }
    currentVNode = newVNode;
  } else {
    console.log("Initial render");
    var $app = (0, _render.render)(newVNode);
    $rootEl = (0, _mount.mount)($app, document.getElementById("app"));
    currentVNode = newVNode;
    // Create the event delegator after the initial render
    (0, _eventDelegator.createEventDelegator)($rootEl);
  }
}
},{"../dom/render":"dom/render.js","../dom/diff":"dom/diff.js","../eventSysytem/mount":"eventSysytem/mount.js","./eventDelegator":"eventSysytem/eventDelegator.js"}],"core/router.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Router = void 0;
var _render = require("../dom/render");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
//manages client-side routing in a single-page application.
// It listens for changes in the URL, updates the displayed
// content based on the current route, 
//and allows navigation between routes. The router also supports handling internal 
//link clicks to change the URL without reloading the page
//Similar to the Router used in React i guess, but ofc super simple version. I think its enough for our framework
var Router = exports.Router = /*#__PURE__*/function () {
  function Router(routes) {
    _classCallCheck(this, Router);
    this.routes = routes;
    window.addEventListener('popstate', this.handleRouteChange.bind(this));
    this.handleRouteChange(); // Initial load
    this.setupLinkListener(); // Add link click listener
  }

  // Handle route changes and update DOM
  return _createClass(Router, [{
    key: "handleRouteChange",
    value: function handleRouteChange() {
      var path = window.location.pathname || '/';
      var queryParams = this.getQueryParams();
      var routeHandler = this.matchRoute(path);
      if (routeHandler) {
        var content = routeHandler({
          path: path,
          queryParams: queryParams
        });
        var appElement = document.getElementById('app');
        if (appElement) {
          // Clear the current content
          while (appElement.firstChild) {
            appElement.removeChild(appElement.firstChild);
          }

          // Render and append new content
          var $newContent = (0, _render.render)(content);
          appElement.appendChild($newContent);
        } else {
          console.error("Root element with id 'app' not found.");
        }
      } else {
        console.error("No handler found for path: ".concat(path));
      }
    }

    // Match the route with dynamic parameters
  }, {
    key: "matchRoute",
    value: function matchRoute(path) {
      var _this = this;
      var _loop = function _loop(route) {
          // Convert route pattern to regex
          var regex = new RegExp('^' + route.replace(/:\w+/g, '(\\w+)') + '$');
          var match = path.match(regex);
          if (match) {
            // Extract parameters from the URL
            var params = _this.extractParams(route, path);
            return {
              v: function v(props) {
                return _this.routes[route](props);
              }
            }; // Pass route props to handler
          }
        },
        _ret;
      for (var route in this.routes) {
        _ret = _loop(route);
        if (_ret) return _ret.v;
      }
      // Return the 404 handler if no route matches
      return this.routes['/404'];
    }

    // Extract parameters from the URL based on route pattern
  }, {
    key: "extractParams",
    value: function extractParams(routePattern, path) {
      var keys = [];
      var regex = new RegExp('^' + routePattern.replace(/:\w+/g, '(\\w+)') + '$');
      var match = path.match(regex);
      if (match) {
        var values = match.slice(1);
        var patternParts = routePattern.split('/');
        patternParts.forEach(function (part, index) {
          if (part.startsWith(':')) {
            keys.push(part.substring(1));
          }
        });
        return keys.reduce(function (params, key, index) {
          params[key] = values[index];
          return params;
        }, {});
      }
      return {};
    }

    // Parse query parameters from the URL
  }, {
    key: "getQueryParams",
    value: function getQueryParams() {
      var queryString = window.location.search.slice(1);
      var params = new URLSearchParams(queryString);
      return params; // Returns a URLSearchParams object
    }
  }, {
    key: "navigate",
    value: function navigate(path) {
      window.history.pushState({}, '', path); // Update the URL without reloading
      this.handleRouteChange(); // Handle the route change
    }
  }, {
    key: "setupLinkListener",
    value: function setupLinkListener() {
      var _this2 = this;
      document.body.addEventListener('click', function (event) {
        if (event.target.tagName === 'A' && event.target.getAttribute('href').startsWith('/')) {
          event.preventDefault(); // Prevent the default full-page reload
          var path = event.target.getAttribute('href');
          _this2.navigate(path); // Use router's navigate method
        }
      });
    }
  }]);
}();
},{"../dom/render":"dom/render.js"}],"core/stateManager.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Store = void 0;
exports.initializeStore = initializeStore;
exports.store = void 0;
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
//used for managing and sharing the application's state(User Data, Application DAta, global vars, etc)
//in our app example we will keep here todo list array and count(just for testing)
//u can find the sate in browser dev console>>Application>>Local Storage(appState)
//we have methods to getCurrent state, setState(update state),load from local storage and add to local storage
//we also have subscribe and notify methods (so we can update changed data on the page)
// Store.js
var Store = exports.Store = /*#__PURE__*/function () {
  function Store() {
    var initialState = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    _classCallCheck(this, Store);
    // Load state from localStorage if it exists, otherwise use the initialState
    var storedState = this.loadStateFromLocalStorage();
    this.state = storedState ? storedState : initialState;
    this.listeners = [];
  }

  // To get the state
  return _createClass(Store, [{
    key: "getState",
    value: function getState() {
      return this.state;
    }

    // To update the state
  }, {
    key: "setState",
    value: function setState(newState) {
      this.state = _objectSpread(_objectSpread({}, this.state), newState);
      this.saveStateToLocalStorage(); // Save the updated state to localStorage
      this.notify(); // Notify listeners that the state has changed
    }

    // To add listeners for state changes
  }, {
    key: "subscribe",
    value: function subscribe(listener) {
      this.listeners.push(listener);
    }

    // Notify listeners when the state changes
  }, {
    key: "notify",
    value: function notify() {
      var _this = this;
      this.listeners.forEach(function (listener) {
        return listener(_this.state);
      });
    }

    // Save the current state to localStorage
  }, {
    key: "saveStateToLocalStorage",
    value: function saveStateToLocalStorage() {
      try {
        var serializedState = JSON.stringify(this.state);
        localStorage.setItem('appState', serializedState);
      } catch (error) {
        console.error('Error saving state to localStorage:', error);
      }
    }

    // Load the state from localStorage
  }, {
    key: "loadStateFromLocalStorage",
    value: function loadStateFromLocalStorage() {
      try {
        var serializedState = localStorage.getItem('appState');
        if (serializedState === null) {
          return undefined; // No saved state, use initial state
        }
        return JSON.parse(serializedState); // Parse the saved state from localStorage
      } catch (error) {
        console.error('Error loading state from localStorage:', error);
        return undefined; // In case of error, fall back to initial state
      }
    }

    // Method to reinitialize the store with a new initial state
  }, {
    key: "reinitialize",
    value: function reinitialize(newInitialState) {
      this.state = _objectSpread({}, newInitialState);
      this.saveStateToLocalStorage(); // Save the new state to localStorage
      this.notify(); // Notify listeners that the state has changed
    }
  }]);
}(); // Function to reinitialize the store with a custom initial state
function initializeStore(newInitialState) {
  // Check if the state already exists in localStorage
  var storedState = store.loadStateFromLocalStorage();

  // If there is no stored state, reinitialize with the newInitialState
  if (storedState === null || storedState === undefined) {
    store.reinitialize(newInitialState); // Reinitialize the store
  } else {
    console.log("Using existing state from localStorage");
  }
}

// Create a store instance with an empty initial state
var store = exports.store = new Store({});

// Initialize and render the app
//renderApp();
/*
  // Usage
  const store = new Store({ count: 0 });
  store.subscribe((state) => {
    // Rerender components when state changes
    renderApp(state);
  });
  */

// Counter component using state
// Counter component using state
/*
function Counter() {
    // Get the current state
    const { count } = getState(); // This should get the count from the global state

    // Define the component structure using createElement
    return createElement('div', {
        children: [
            createElement('h1', {
                attrs: {
                    props: { id: 'h1' }, // Regular attributes
                    events: {} // No events for this element
                },
                children: [`Count: ${count}`] // Display the current count
            }),
            createElement('button', {
                attrs: {
                    props: {}, // Button does not need specific attributes
                    events: {
                        onClick: () => {
                            const newCount = count + 1;
                            setState({ count: newCount }); // Update the global state
                            console.log(newCount, "NEW Count ON CLICK");
                        }
                    }
                },
                children: ['Increment']
            })
        ]
    });
}

*/

/*
// Global state (no localStorage involved)
let state = {count:0, todo:"get dressed"}; // Initialize state directly

// Get the current state
export function getState() {
    return state;
}

// Update the state and trigger a re-render
export function setState(newState) {
   // console.log("current state", state, "new state", newState);
    state = { ...state, ...newState }; // Update the global state
   // console.log(state, "SETED STATE");
    renderApp(); // Trigger re-render
}
*/
},{}],"components/button.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Button = Button;
var _createElem = require("../dom/createElem");
function Button(_ref) {
  var id = _ref.id,
    onClick = _ref.onClick,
    children = _ref.children,
    style = _ref.style;
  return (0, _createElem.createElement)('button', {
    attrs: {
      props: {
        id: id,
        style: style
      },
      events: {
        onClick: onClick
      }
    },
    children: Array.isArray(children) ? children : [children]
  });
}
},{"../dom/createElem":"dom/createElem.js"}],"components/div.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Div = Div;
var _createElem = require("../dom/createElem");
function Div(_ref) {
  var id = _ref.id,
    children = _ref.children,
    style = _ref.style;
  return (0, _createElem.createElement)('div', {
    attrs: {
      props: {
        id: id,
        style: style
      }
    },
    children: Array.isArray(children) ? children : [children]
  });
}
},{"../dom/createElem":"dom/createElem.js"}],"components/form.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Form = Form;
var _createElem = require("../dom/createElem");
function Form(_ref) {
  var id = _ref.id,
    onSubmit = _ref.onSubmit,
    children = _ref.children,
    style = _ref.style;
  return (0, _createElem.createElement)('form', {
    attrs: {
      props: {
        id: id,
        style: style
      },
      events: {
        onSubmit: onSubmit
      }
    },
    children: Array.isArray(children) ? children : [children]
  });
}
},{"../dom/createElem":"dom/createElem.js"}],"components/label.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Label = Label;
var _createElem = require("../dom/createElem");
function Label(_ref) {
  var forId = _ref.forId,
    children = _ref.children,
    style = _ref.style;
  return (0, _createElem.createElement)('label', {
    attrs: {
      props: {
        htmlFor: forId,
        style: style
      }
    },
    children: Array.isArray(children) ? children : [children]
  });
}
},{"../dom/createElem":"dom/createElem.js"}],"components/paragraph.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Paragraph = Paragraph;
var _createElem = require("../dom/createElem");
function Paragraph(_ref) {
  var id = _ref.id,
    children = _ref.children,
    style = _ref.style,
    className = _ref.className;
  return (0, _createElem.createElement)('p', {
    attrs: {
      props: {
        id: id,
        style: style,
        className: className
      }
    },
    children: Array.isArray(children) ? children : [children]
  });
}
},{"../dom/createElem":"dom/createElem.js"}],"components/input.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Input = Input;
var _createElem = require("../dom/createElem");
function Input(_ref) {
  var id = _ref.id,
    value = _ref.value,
    onInput = _ref.onInput,
    placeholder = _ref.placeholder,
    _ref$type = _ref.type,
    type = _ref$type === void 0 ? 'text' : _ref$type,
    style = _ref.style;
  return (0, _createElem.createElement)('input', {
    attrs: {
      props: {
        id: id,
        value: value,
        placeholder: placeholder,
        type: type,
        style: style
      },
      events: {
        onInput: onInput
      }
    }
  });
}
},{"../dom/createElem":"dom/createElem.js"}],"core/httpClient.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HttpClient = void 0;
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, catch: function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// HttpClient to make HTTP requests
var HttpClient = exports.HttpClient = /*#__PURE__*/function () {
  function HttpClient() {
    _classCallCheck(this, HttpClient);
  }
  return _createClass(HttpClient, null, [{
    key: "request",
    value: // Centralized request logic for all HTTP methods
    function () {
      var _request = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(url) {
        var _ref,
          _ref$method,
          method,
          _ref$headers,
          headers,
          _ref$body,
          body,
          response,
          _args = arguments;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _ref = _args.length > 1 && _args[1] !== undefined ? _args[1] : {}, _ref$method = _ref.method, method = _ref$method === void 0 ? 'GET' : _ref$method, _ref$headers = _ref.headers, headers = _ref$headers === void 0 ? {} : _ref$headers, _ref$body = _ref.body, body = _ref$body === void 0 ? null : _ref$body;
              _context.prev = 1;
              console.info("Making ".concat(method, " request to: ").concat(url));
              _context.next = 5;
              return fetch(url, {
                method: method,
                headers: _objectSpread({
                  'Content-Type': 'application/json'
                }, headers),
                body: body ? JSON.stringify(body) : null // Only include body for methods like POST, PUT
              });
            case 5:
              response = _context.sent;
              if (response.ok) {
                _context.next = 8;
                break;
              }
              throw new Error("HTTP ".concat(method, " Error: ").concat(response.status, " - ").concat(response.statusText));
            case 8:
              _context.next = 10;
              return response.json();
            case 10:
              return _context.abrupt("return", _context.sent);
            case 13:
              _context.prev = 13;
              _context.t0 = _context["catch"](1);
              console.error("".concat(method, " request failed:"), _context.t0);
              return _context.abrupt("return", {
                error: "".concat(method, " request failed: ").concat(_context.t0.message)
              });
            case 17:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[1, 13]]);
      }));
      function request(_x) {
        return _request.apply(this, arguments);
      }
      return request;
    }() // GET request (no body)
  }, {
    key: "get",
    value: function () {
      var _get = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(url) {
        var headers,
          _args2 = arguments;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              headers = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : {};
              return _context2.abrupt("return", this.request(url, {
                method: 'GET',
                headers: headers
              }));
            case 2:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function get(_x2) {
        return _get.apply(this, arguments);
      }
      return get;
    }() // POST request (with body)
  }, {
    key: "post",
    value: function () {
      var _post = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3(url) {
        var data,
          headers,
          _args3 = arguments;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              data = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : {};
              headers = _args3.length > 2 && _args3[2] !== undefined ? _args3[2] : {};
              return _context3.abrupt("return", this.request(url, {
                method: 'POST',
                headers: headers,
                body: data
              }));
            case 3:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this);
      }));
      function post(_x3) {
        return _post.apply(this, arguments);
      }
      return post;
    }() // PUT request (with body)
  }, {
    key: "put",
    value: function () {
      var _put = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4(url) {
        var data,
          headers,
          _args4 = arguments;
        return _regeneratorRuntime().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              data = _args4.length > 1 && _args4[1] !== undefined ? _args4[1] : {};
              headers = _args4.length > 2 && _args4[2] !== undefined ? _args4[2] : {};
              return _context4.abrupt("return", this.request(url, {
                method: 'PUT',
                headers: headers,
                body: data
              }));
            case 3:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this);
      }));
      function put(_x4) {
        return _put.apply(this, arguments);
      }
      return put;
    }() // PATCH request (with body)
  }, {
    key: "patch",
    value: function () {
      var _patch = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5(url) {
        var data,
          headers,
          _args5 = arguments;
        return _regeneratorRuntime().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              data = _args5.length > 1 && _args5[1] !== undefined ? _args5[1] : {};
              headers = _args5.length > 2 && _args5[2] !== undefined ? _args5[2] : {};
              return _context5.abrupt("return", this.request(url, {
                method: 'PATCH',
                headers: headers,
                body: data
              }));
            case 3:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this);
      }));
      function patch(_x5) {
        return _patch.apply(this, arguments);
      }
      return patch;
    }() // DELETE request (optionally with body)
  }, {
    key: "delete",
    value: function () {
      var _delete2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee6(url) {
        var data,
          headers,
          _args6 = arguments;
        return _regeneratorRuntime().wrap(function _callee6$(_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              data = _args6.length > 1 && _args6[1] !== undefined ? _args6[1] : {};
              headers = _args6.length > 2 && _args6[2] !== undefined ? _args6[2] : {};
              return _context6.abrupt("return", this.request(url, {
                method: 'DELETE',
                headers: headers,
                body: data
              }));
            case 3:
            case "end":
              return _context6.stop();
          }
        }, _callee6, this);
      }));
      function _delete(_x6) {
        return _delete2.apply(this, arguments);
      }
      return _delete;
    }()
  }]);
}();
},{}],"features/lazydrop.js":[function(require,module,exports) {
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LazyDropdown = LazyDropdown;
var _stateManager = require("../core/stateManager");
var _createElem = require("../dom/createElem");
var _renderApp = require("../eventSysytem/renderApp");
function LazyDropdown(_ref) {
  var options = _ref.options,
    _ref$visibleOptions = _ref.visibleOptions,
    visibleOptions = _ref$visibleOptions === void 0 ? 20 : _ref$visibleOptions;
  // Get the current state from the store
  var _store$getState = _stateManager.store.getState(),
    startIndex = _store$getState.startIndex,
    endIndex = _store$getState.endIndex;

  // Handle the scroll event to load more options dynamically
  var handleScroll = function handleScroll(event) {
    var dropdown = event.target;
    var scrollPosition = dropdown.scrollTop;
    var dropdownHeight = dropdown.clientHeight;
    var totalHeight = dropdown.scrollHeight;

    // Check if the user has scrolled to the bottom
    if (scrollPosition + dropdownHeight >= totalHeight) {
      var newEndIndex = Math.min(endIndex + visibleOptions, options.length);
      var newStartIndex = Math.max(0, newEndIndex - visibleOptions);
      if (newEndIndex > endIndex) {
        // Update the indices in the global store
        _stateManager.store.setState({
          startIndex: newStartIndex,
          endIndex: newEndIndex
        });
        // Trigger re-render after updating the state
        (0, _renderApp.renderApp)();
      }
    }

    // Check if the user has scrolled to the top
    if (scrollPosition === 0) {
      var _newStartIndex = Math.max(startIndex - visibleOptions, 0);
      var _newEndIndex = Math.min(_newStartIndex + visibleOptions, options.length);
      if (_newStartIndex < startIndex) {
        // Update the indices in the global store
        _stateManager.store.setState({
          startIndex: _newStartIndex,
          endIndex: _newEndIndex
        });
        // Trigger re-render after updating the state
        (0, _renderApp.renderApp)();
      }
    }
  };

  // Render the visible subset of options from the store
  var visibleOptionsList = options.slice(startIndex, endIndex);
  return (0, _createElem.createElement)('div', {
    attrs: {
      props: {
        class: 'lazy-dropdown',
        style: 'height: 200px; overflow-y: auto; border: 1px solid #ccc;' // Apply styles directly in the props attribute
      },
      events: {
        onScroll: handleScroll
      } // Attach the scroll handler
    },
    children: visibleOptionsList.map(function (option) {
      return (0, _createElem.createElement)('div', {
        attrs: {
          props: {
            class: 'dropdown-option',
            style: 'padding: 5px;' // Apply styles directly in the props attribute
          }
        },
        children: [option]
      });
    })
  });
}
},{"../core/stateManager":"core/stateManager.js","../dom/createElem":"dom/createElem.js","../eventSysytem/renderApp":"eventSysytem/renderApp.js"}],"test.js":[function(require,module,exports) {
var define;
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.App = App;
exports.CatFactComponent = CatFactComponent;
exports.ItemsComponent = ItemsComponent;
exports.TestComponent = TestComponent;
exports.TodoComponent = TodoComponent;
var _createElem = require("./dom/createElem");
var _renderApp = require("./eventSysytem/renderApp");
var _router = require("./core/router");
var _stateManager = require("./core/stateManager");
var _button = require("./components/button");
var _div = require("./components/div");
var _form = require("./components/form");
var _label = require("./components/label");
var _paragraph = require("./components/paragraph");
var _input = require("./components/input");
var _httpClient = require("./core/httpClient");
var _lazydrop = require("./features/lazydrop");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, catch: function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
//CODE BY USER OF FRAMEWORK 
// TODO PAGE

//it like useState in React //those values will be saved in local storage
var initialState = {
  todo: [],
  fact: "",
  //cat fact to demonstrate httpClient getting data from external api
  showTestComponent: true,
  textContent: "Hello",
  editingIndex: null,
  editedTodo: "",
  startIndex: 0,
  //lazy dropdown
  endIndex: 20 //lazy dropdown
};
(0, _stateManager.initializeStore)(initialState);

//routes
var routes = {
  '/': App,
  '/todo': TodoComponent,
  '/items/:id': ItemsComponent,
  '/404': NotFoundComponent,
  '/cats': CatFactComponent,
  '/test': TestComponent
};

// Initialize the router
var router = new _router.Router(routes);

//main component(Home PAge) (will contain nav buttons)

function App(_ref) {
  var path = _ref.path,
    queryParams = _ref.queryParams;
  return (0, _div.Div)({
    id: "main-app",
    // Main container
    class: "any",
    style: 'background-color: lightblue;',
    children: [
    // Navigation Buttons
    (0, _div.Div)({
      id: 'navigation',
      class: "nav",
      children: [(0, _button.Button)({
        id: 'home-button',
        onClick: function onClick() {
          return router.navigate('/');
        },
        children: 'Home'
      }), (0, _button.Button)({
        id: 'todo-button',
        onClick: function onClick() {
          return router.navigate('/todo');
        },
        children: 'Todo'
      }), (0, _button.Button)({
        id: 'contact-button',
        onClick: function onClick() {
          return router.navigate('/cats');
        },
        children: 'Bonus'
      }), (0, _button.Button)({
        id: 'tst-button',
        onClick: function onClick() {
          return router.navigate('/test');
        },
        children: 'Test'
      })]
    }),
    // Main Content
    (0, _createElem.createElement)('div', {
      children: [(0, _createElem.createElement)('h1', {
        attrs: {
          props: {
            id: 'header',
            class: 'class'
          }
        },
        children: ['Todo App'] // Change the header text to 'Todo App'
      })]
    })]
  });
}
(0, _renderApp.setRootComponent)(App);

//Todo page
function TodoComponent() {
  var _store$getState = _stateManager.store.getState(),
    todo = _store$getState.todo; // Access todo list from the store

  // Local variable to hold the new todo text
  var localNewTodo = '';

  // Handle input change for new todo
  var handleInputChange = function handleInputChange(event) {
    localNewTodo = event.target.value;
  };

  // Handle form submission to add a new todo
  var handleSubmit = function handleSubmit(event) {
    event.preventDefault();
    if (localNewTodo.trim()) {
      // Add the new todo with 'done' status as false
      _stateManager.store.setState({
        todo: [].concat(_toConsumableArray(todo), [{
          text: localNewTodo,
          done: false
        }])
      });
      (0, _renderApp.renderApp)(); // Trigger re-render
    }
  };

  // Handle item click to navigate to individual item for editing
  var handleItemClick = function handleItemClick(itemId) {
    router.navigate("/items/".concat(itemId));
  };

  // Handle clearing all todos
  var handleClearTodos = function handleClearTodos() {
    _stateManager.store.setState({
      todo: []
    });
    (0, _renderApp.renderApp)(); // Trigger re-render
  };

  // Handle marking a todo as done
  var handleMarkAsDone = function handleMarkAsDone(index) {
    var updatedTodos = _toConsumableArray(todo);
    updatedTodos[index].done = !updatedTodos[index].done; // Toggle 'done' status
    _stateManager.store.setState({
      todo: updatedTodos
    });
    (0, _renderApp.renderApp)(); // Trigger re-render
  };
  return (0, _div.Div)({
    id: 'todo-page',
    children: [(0, _button.Button)({
      id: 'home-button',
      onClick: function onClick() {
        return router.navigate('/');
      },
      children: '<<<Home'
    }), (0, _label.Label)({
      forId: 'todo-header',
      children: 'TODO Page'
    }), (0, _div.Div)({
      id: 'todo-list',
      children: todo.map(function (item, index) {
        return (0, _div.Div)({
          id: "todo-item-".concat(index),
          children: [(0, _label.Label)({
            forId: "todo-text-".concat(index),
            children: item.text,
            style: "text-decoration: ".concat(item.done ? 'line-through' : 'none')
          }), (0, _button.Button)({
            id: "modify-button-".concat(index),
            onClick: function onClick() {
              return handleItemClick(index + 1);
            },
            children: 'Modify',
            style: item.done ? 'display: none' : ''
          }), (0, _button.Button)({
            id: "done-button-".concat(index),
            onClick: function onClick() {
              return handleMarkAsDone(index);
            },
            children: item.done ? 'Undo' : 'Mark as Done'
          })]
        });
      })
    }), (0, _form.Form)({
      id: 'todo-form',
      onSubmit: handleSubmit,
      children: [(0, _input.Input)({
        id: 'todo-input',
        placeholder: 'Enter new todo',
        // Added empty value since otherwise it shows undefined for some reason
        value: "",
        onInput: handleInputChange
      }), (0, _button.Button)({
        id: 'submit-button',
        children: 'Submit'
      })]
    }), (0, _button.Button)({
      id: 'clear-todo-button',
      onClick: handleClearTodos,
      children: 'Clear Todos'
    })]
  });
}

//page to demonstrate Router dynamic urls(/items/:id)
function ItemsComponent(_ref2) {
  var path = _ref2.path;
  var _store$getState2 = _stateManager.store.getState(),
    todo = _store$getState2.todo,
    editingIndex = _store$getState2.editingIndex,
    editedTodo = _store$getState2.editedTodo;
  var itemId = parseInt(path.split('/')[2], 10) - 1; // Get the specific todo
  var selectedTodo = todo[itemId];
  if (!selectedTodo) {
    return (0, _div.Div)({
      children: [(0, _paragraph.Paragraph)({
        children: ['Todo item not found']
      })]
    });
  }
  var localEditedTodo = editedTodo || selectedTodo.text; // Temporary local state

  var handleInputChange = function handleInputChange(event) {
    localEditedTodo = event.target.value; // Update local variable instead
  };
  var handleSave = function handleSave() {
    if (localEditedTodo.trim()) {
      var updatedTodos = _toConsumableArray(todo);
      updatedTodos[itemId] = _objectSpread(_objectSpread({}, selectedTodo), {}, {
        text: localEditedTodo
      });
      _stateManager.store.setState({
        todo: updatedTodos,
        editingIndex: null,
        editedTodo: ''
      });
      (0, _renderApp.renderApp)();
    }
  };
  var handleDelete = function handleDelete() {
    var updatedTodos = todo.filter(function (_, index) {
      return index !== itemId;
    });
    _stateManager.store.setState({
      todo: updatedTodos
    });
    (0, _renderApp.renderApp)();
    router.navigate('/todo');
  };
  var handleEdit = function handleEdit() {
    _stateManager.store.setState({
      editingIndex: itemId,
      editedTodo: selectedTodo.text
    });
  };
  var handleCancel = function handleCancel() {
    _stateManager.store.setState({
      editingIndex: null,
      editedTodo: ''
    });
    router.navigate('/todo');
  };
  return (0, _div.Div)({
    children: [(0, _button.Button)({
      id: 'home-button',
      onClick: function onClick() {
        return router.navigate('/');
      },
      children: '<<<Home'
    }), (0, _createElem.createElement)('h2', {
      children: ['Todo Item']
    }), editingIndex === itemId ? (0, _div.Div)({
      children: [(0, _input.Input)({
        id: 'edit-input',
        type: 'text',
        value: localEditedTodo,
        onInput: handleInputChange
      }), (0, _button.Button)({
        id: 'save-button',
        children: 'Save',
        onClick: handleSave
      }), (0, _button.Button)({
        id: 'cancel-button',
        children: 'Cancel',
        onClick: handleCancel
      })]
    }) : (0, _div.Div)({
      children: [(0, _paragraph.Paragraph)({
        children: ["Todo: ".concat(selectedTodo.text)]
      }), (0, _button.Button)({
        id: 'edit-button',
        children: 'Edit',
        onClick: handleEdit
      }), (0, _button.Button)({
        id: 'delete-button',
        children: 'Delete',
        onClick: handleDelete
      })]
    })]
  });
}

//demonstrate HTTPClient 
function CatFactComponent() {
  // Function to fetch the cat fact and update the global state
  var fetchCatFact = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      var data;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            _context.prev = 0;
            _context.next = 3;
            return _httpClient.HttpClient.get('https://catfact.ninja/fact');
          case 3:
            data = _context.sent;
            //getting data from external api
            if (data && data.fact) {
              _stateManager.store.setState({
                fact: data.fact
              }); // Update the global state with the fetched fact
            } else {
              _stateManager.store.setState({
                fact: 'Failed to fetch cat fact'
              });
            }
            _context.next = 10;
            break;
          case 7:
            _context.prev = 7;
            _context.t0 = _context["catch"](0);
            _stateManager.store.setState({
              fact: 'An error occurred while fetching cat fact'
            });
          case 10:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[0, 7]]);
    }));
    return function fetchCatFact() {
      return _ref3.apply(this, arguments);
    };
  }();

  // Render the component that will show the cat fact and the button
  return (0, _div.Div)({
    children: [
    // Home Button
    (0, _button.Button)({
      id: 'home-button',
      onClick: function onClick() {
        return router.navigate('/');
      },
      children: '<<<Home'
    }), (0, _createElem.createElement)('h2', {
      children: ['Cat Fact']
    }), (0, _paragraph.Paragraph)({
      children: [_stateManager.store.getState().fact || 'No fact loaded yet.'] // Display the fact from the store or default message
    }),
    // Add a button to fetch a random cat fact
    (0, _button.Button)({
      id: 'get-fact-button',
      onClick: fetchCatFact,
      // Fetch a new fact when the button is clicked
      children: 'Get Random Cat Fact'
    })]
  });
}

//TEST   LazyDropdown as a bonus

function TestComponent() {
  // Example array of 10k items
  var largeOptionsArray = Array.from({
    length: 10000
  }, function (_, i) {
    return "Option ".concat(i + 1);
  });
  // console.log(largeOptionsArray, "large")
  return (0, _div.Div)({
    children: [
    // Home Button
    (0, _button.Button)({
      id: 'home-button',
      onClick: function onClick() {
        return router.navigate('/');
      },
      children: '<<<Home'
    }), (0, _createElem.createElement)('h2', {
      children: ['Test Component']
    }), (0, _paragraph.Paragraph)({
      children: ['This is a test component for lazy dropdown']
    }),
    // Integrate LazyDropdown here
    (0, _lazydrop.LazyDropdown)({
      options: largeOptionsArray
    })]
  });
}

//Not found page
function NotFoundComponent() {
  console.log("Not found");
  return (0, _div.Div)({
    children: [(0, _createElem.createElement)('h2', {
      children: ['404 Not Found']
    }), (0, _paragraph.Paragraph)({
      children: ['The page you are looking for does not exist.']
    })]
  });
}

//re-render on state update(for example new item added to todo list)
_stateManager.store.subscribe(function () {
  (0, _renderApp.renderApp)();
  // Ensure the current route is re-rendered
  router.handleRouteChange();
});
// Trigger the first render
(0, _renderApp.renderApp)();
},{"./dom/createElem":"dom/createElem.js","./eventSysytem/renderApp":"eventSysytem/renderApp.js","./core/router":"core/router.js","./core/stateManager":"core/stateManager.js","./components/button":"components/button.js","./components/div":"components/div.js","./components/form":"components/form.js","./components/label":"components/label.js","./components/paragraph":"components/paragraph.js","./components/input":"components/input.js","./core/httpClient":"core/httpClient.js","./features/lazydrop":"features/lazydrop.js"}],"../node_modules/parcel-bundler/src/builtins/hmr-runtime.js":[function(require,module,exports) {
var global = arguments[3];
var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
  OldModule.call(this, moduleName);
  this.hot = {
    data: module.bundle.hotData,
    _acceptCallbacks: [],
    _disposeCallbacks: [],
    accept: function (fn) {
      this._acceptCallbacks.push(fn || function () {});
    },
    dispose: function (fn) {
      this._disposeCallbacks.push(fn);
    }
  };
  module.bundle.hotData = null;
}
module.bundle.Module = Module;
var checkedAssets, assetsToAccept;
var parent = module.bundle.parent;
if ((!parent || !parent.isParcelRequire) && typeof WebSocket !== 'undefined') {
  var hostname = "" || location.hostname;
  var protocol = location.protocol === 'https:' ? 'wss' : 'ws';
  var ws = new WebSocket(protocol + '://' + hostname + ':' + "37017" + '/');
  ws.onmessage = function (event) {
    checkedAssets = {};
    assetsToAccept = [];
    var data = JSON.parse(event.data);
    if (data.type === 'update') {
      var handled = false;
      data.assets.forEach(function (asset) {
        if (!asset.isNew) {
          var didAccept = hmrAcceptCheck(global.parcelRequire, asset.id);
          if (didAccept) {
            handled = true;
          }
        }
      });

      // Enable HMR for CSS by default.
      handled = handled || data.assets.every(function (asset) {
        return asset.type === 'css' && asset.generated.js;
      });
      if (handled) {
        console.clear();
        data.assets.forEach(function (asset) {
          hmrApply(global.parcelRequire, asset);
        });
        assetsToAccept.forEach(function (v) {
          hmrAcceptRun(v[0], v[1]);
        });
      } else if (location.reload) {
        // `location` global exists in a web worker context but lacks `.reload()` function.
        location.reload();
      }
    }
    if (data.type === 'reload') {
      ws.close();
      ws.onclose = function () {
        location.reload();
      };
    }
    if (data.type === 'error-resolved') {
      console.log('[parcel] ✨ Error resolved');
      removeErrorOverlay();
    }
    if (data.type === 'error') {
      console.error('[parcel] 🚨  ' + data.error.message + '\n' + data.error.stack);
      removeErrorOverlay();
      var overlay = createErrorOverlay(data);
      document.body.appendChild(overlay);
    }
  };
}
function removeErrorOverlay() {
  var overlay = document.getElementById(OVERLAY_ID);
  if (overlay) {
    overlay.remove();
  }
}
function createErrorOverlay(data) {
  var overlay = document.createElement('div');
  overlay.id = OVERLAY_ID;

  // html encode message and stack trace
  var message = document.createElement('div');
  var stackTrace = document.createElement('pre');
  message.innerText = data.error.message;
  stackTrace.innerText = data.error.stack;
  overlay.innerHTML = '<div style="background: black; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; opacity: 0.85; font-family: Menlo, Consolas, monospace; z-index: 9999;">' + '<span style="background: red; padding: 2px 4px; border-radius: 2px;">ERROR</span>' + '<span style="top: 2px; margin-left: 5px; position: relative;">🚨</span>' + '<div style="font-size: 18px; font-weight: bold; margin-top: 20px;">' + message.innerHTML + '</div>' + '<pre>' + stackTrace.innerHTML + '</pre>' + '</div>';
  return overlay;
}
function getParents(bundle, id) {
  var modules = bundle.modules;
  if (!modules) {
    return [];
  }
  var parents = [];
  var k, d, dep;
  for (k in modules) {
    for (d in modules[k][1]) {
      dep = modules[k][1][d];
      if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) {
        parents.push(k);
      }
    }
  }
  if (bundle.parent) {
    parents = parents.concat(getParents(bundle.parent, id));
  }
  return parents;
}
function hmrApply(bundle, asset) {
  var modules = bundle.modules;
  if (!modules) {
    return;
  }
  if (modules[asset.id] || !bundle.parent) {
    var fn = new Function('require', 'module', 'exports', asset.generated.js);
    asset.isNew = !modules[asset.id];
    modules[asset.id] = [fn, asset.deps];
  } else if (bundle.parent) {
    hmrApply(bundle.parent, asset);
  }
}
function hmrAcceptCheck(bundle, id) {
  var modules = bundle.modules;
  if (!modules) {
    return;
  }
  if (!modules[id] && bundle.parent) {
    return hmrAcceptCheck(bundle.parent, id);
  }
  if (checkedAssets[id]) {
    return;
  }
  checkedAssets[id] = true;
  var cached = bundle.cache[id];
  assetsToAccept.push([bundle, id]);
  if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
    return true;
  }
  return getParents(global.parcelRequire, id).some(function (id) {
    return hmrAcceptCheck(global.parcelRequire, id);
  });
}
function hmrAcceptRun(bundle, id) {
  var cached = bundle.cache[id];
  bundle.hotData = {};
  if (cached) {
    cached.hot.data = bundle.hotData;
  }
  if (cached && cached.hot && cached.hot._disposeCallbacks.length) {
    cached.hot._disposeCallbacks.forEach(function (cb) {
      cb(bundle.hotData);
    });
  }
  delete bundle.cache[id];
  bundle(id);
  cached = bundle.cache[id];
  if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
    cached.hot._acceptCallbacks.forEach(function (cb) {
      cb();
    });
    return true;
  }
}
},{}]},{},["../node_modules/parcel-bundler/src/builtins/hmr-runtime.js","test.js"], null)
//# sourceMappingURL=/test.e98b79dd.js.map