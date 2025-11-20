"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "vendor-chunks/array-source";
exports.ids = ["vendor-chunks/array-source"];
exports.modules = {

/***/ "(ssr)/./node_modules/array-source/cancel.js":
/*!*********************************************!*\
  !*** ./node_modules/array-source/cancel.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {\n  this._array = null;\n  return Promise.resolve();\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHNzcikvLi9ub2RlX21vZHVsZXMvYXJyYXktc291cmNlL2NhbmNlbC5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUEsNkJBQWUsc0NBQVc7QUFDMUI7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdHJhbnNjYWxpdHktYW5hbHl6ZXIvLi9ub2RlX21vZHVsZXMvYXJyYXktc291cmNlL2NhbmNlbC5qcz85MjMxIl0sInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uKCkge1xuICB0aGlzLl9hcnJheSA9IG51bGw7XG4gIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbn1cbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(ssr)/./node_modules/array-source/cancel.js\n");

/***/ }),

/***/ "(ssr)/./node_modules/array-source/index.js":
/*!********************************************!*\
  !*** ./node_modules/array-source/index.js ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ array)\n/* harmony export */ });\n/* harmony import */ var _cancel__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./cancel */ \"(ssr)/./node_modules/array-source/cancel.js\");\n/* harmony import */ var _read__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./read */ \"(ssr)/./node_modules/array-source/read.js\");\n\n\n\nfunction array(array) {\n  return new ArraySource(array instanceof Uint8Array ? array : new Uint8Array(array));\n}\n\nfunction ArraySource(array) {\n  this._array = array;\n}\n\nArraySource.prototype.read = _read__WEBPACK_IMPORTED_MODULE_1__[\"default\"];\nArraySource.prototype.cancel = _cancel__WEBPACK_IMPORTED_MODULE_0__[\"default\"];\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHNzcikvLi9ub2RlX21vZHVsZXMvYXJyYXktc291cmNlL2luZGV4LmpzIiwibWFwcGluZ3MiOiI7Ozs7OztBQUFvQztBQUNKOztBQUVqQjtBQUNmO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBLDZCQUE2Qiw2Q0FBVTtBQUN2QywrQkFBK0IsK0NBQVkiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90cmFuc2NhbGl0eS1hbmFseXplci8uL25vZGVfbW9kdWxlcy9hcnJheS1zb3VyY2UvaW5kZXguanM/MDU2NSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgYXJyYXlfY2FuY2VsIGZyb20gXCIuL2NhbmNlbFwiO1xuaW1wb3J0IGFycmF5X3JlYWQgZnJvbSBcIi4vcmVhZFwiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBhcnJheShhcnJheSkge1xuICByZXR1cm4gbmV3IEFycmF5U291cmNlKGFycmF5IGluc3RhbmNlb2YgVWludDhBcnJheSA/IGFycmF5IDogbmV3IFVpbnQ4QXJyYXkoYXJyYXkpKTtcbn1cblxuZnVuY3Rpb24gQXJyYXlTb3VyY2UoYXJyYXkpIHtcbiAgdGhpcy5fYXJyYXkgPSBhcnJheTtcbn1cblxuQXJyYXlTb3VyY2UucHJvdG90eXBlLnJlYWQgPSBhcnJheV9yZWFkO1xuQXJyYXlTb3VyY2UucHJvdG90eXBlLmNhbmNlbCA9IGFycmF5X2NhbmNlbDtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(ssr)/./node_modules/array-source/index.js\n");

/***/ }),

/***/ "(ssr)/./node_modules/array-source/read.js":
/*!*******************************************!*\
  !*** ./node_modules/array-source/read.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {\n  var array = this._array;\n  this._array = null;\n  return Promise.resolve(array ? {done: false, value: array} : {done: true, value: undefined});\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHNzcikvLi9ub2RlX21vZHVsZXMvYXJyYXktc291cmNlL3JlYWQuanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFBLDZCQUFlLHNDQUFXO0FBQzFCO0FBQ0E7QUFDQSxrQ0FBa0MsMkJBQTJCLEdBQUcsNkJBQTZCO0FBQzdGIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdHJhbnNjYWxpdHktYW5hbHl6ZXIvLi9ub2RlX21vZHVsZXMvYXJyYXktc291cmNlL3JlYWQuanM/MmU3MCJdLCJzb3VyY2VzQ29udGVudCI6WyJleHBvcnQgZGVmYXVsdCBmdW5jdGlvbigpIHtcbiAgdmFyIGFycmF5ID0gdGhpcy5fYXJyYXk7XG4gIHRoaXMuX2FycmF5ID0gbnVsbDtcbiAgcmV0dXJuIFByb21pc2UucmVzb2x2ZShhcnJheSA/IHtkb25lOiBmYWxzZSwgdmFsdWU6IGFycmF5fSA6IHtkb25lOiB0cnVlLCB2YWx1ZTogdW5kZWZpbmVkfSk7XG59XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(ssr)/./node_modules/array-source/read.js\n");

/***/ })

};
;