"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "vendor-chunks/path-source";
exports.ids = ["vendor-chunks/path-source"];
exports.modules = {

/***/ "(ssr)/./node_modules/path-source/fetch.js":
/*!*******************************************!*\
  !*** ./node_modules/path-source/fetch.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var array_source__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! array-source */ \"(ssr)/./node_modules/array-source/index.js\");\n\n\n/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(url) {\n  return fetch(url).then(function(response) {\n    return response.body && response.body.getReader\n        ? response.body.getReader()\n        : response.arrayBuffer().then(array_source__WEBPACK_IMPORTED_MODULE_0__[\"default\"]);\n  });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHNzcikvLi9ub2RlX21vZHVsZXMvcGF0aC1zb3VyY2UvZmV0Y2guanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBaUM7O0FBRWpDLDZCQUFlLG9DQUFTO0FBQ3hCO0FBQ0E7QUFDQTtBQUNBLHNDQUFzQyxvREFBSztBQUMzQyxHQUFHO0FBQ0giLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90cmFuc2NhbGl0eS1hbmFseXplci8uL25vZGVfbW9kdWxlcy9wYXRoLXNvdXJjZS9mZXRjaC5qcz84MzEyIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBhcnJheSBmcm9tIFwiYXJyYXktc291cmNlXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uKHVybCkge1xuICByZXR1cm4gZmV0Y2godXJsKS50aGVuKGZ1bmN0aW9uKHJlc3BvbnNlKSB7XG4gICAgcmV0dXJuIHJlc3BvbnNlLmJvZHkgJiYgcmVzcG9uc2UuYm9keS5nZXRSZWFkZXJcbiAgICAgICAgPyByZXNwb25zZS5ib2R5LmdldFJlYWRlcigpXG4gICAgICAgIDogcmVzcG9uc2UuYXJyYXlCdWZmZXIoKS50aGVuKGFycmF5KTtcbiAgfSk7XG59XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(ssr)/./node_modules/path-source/fetch.js\n");

/***/ }),

/***/ "(ssr)/./node_modules/path-source/index.js":
/*!*******************************************!*\
  !*** ./node_modules/path-source/index.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ path)\n/* harmony export */ });\n/* harmony import */ var _fetch__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./fetch */ \"(ssr)/./node_modules/path-source/fetch.js\");\n/* harmony import */ var _request__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./request */ \"(ssr)/./node_modules/path-source/request.js\");\n\n\n\nfunction path(path) {\n  return (typeof fetch === \"function\" ? _fetch__WEBPACK_IMPORTED_MODULE_0__[\"default\"] : _request__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(path);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHNzcikvLi9ub2RlX21vZHVsZXMvcGF0aC1zb3VyY2UvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQWdDO0FBQ0k7O0FBRXJCO0FBQ2Ysd0NBQXdDLDhDQUFTLEdBQUcsZ0RBQVc7QUFDL0QiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90cmFuc2NhbGl0eS1hbmFseXplci8uL25vZGVfbW9kdWxlcy9wYXRoLXNvdXJjZS9pbmRleC5qcz85ZjQ2Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBmZXRjaFBhdGggZnJvbSBcIi4vZmV0Y2hcIjtcbmltcG9ydCByZXF1ZXN0UGF0aCBmcm9tIFwiLi9yZXF1ZXN0XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHBhdGgocGF0aCkge1xuICByZXR1cm4gKHR5cGVvZiBmZXRjaCA9PT0gXCJmdW5jdGlvblwiID8gZmV0Y2hQYXRoIDogcmVxdWVzdFBhdGgpKHBhdGgpO1xufVxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(ssr)/./node_modules/path-source/index.js\n");

/***/ }),

/***/ "(ssr)/./node_modules/path-source/request.js":
/*!*********************************************!*\
  !*** ./node_modules/path-source/request.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var array_source__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! array-source */ \"(ssr)/./node_modules/array-source/index.js\");\n\n\n/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(url) {\n  return new Promise(function(resolve, reject) {\n    var request = new XMLHttpRequest;\n    request.responseType = \"arraybuffer\";\n    request.onload = function() { resolve((0,array_source__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(request.response)); };\n    request.onerror = reject;\n    request.ontimeout = reject;\n    request.open(\"GET\", url, true);\n    request.send();\n  });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHNzcikvLi9ub2RlX21vZHVsZXMvcGF0aC1zb3VyY2UvcmVxdWVzdC5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUFpQzs7QUFFakMsNkJBQWUsb0NBQVM7QUFDeEI7QUFDQTtBQUNBO0FBQ0Esa0NBQWtDLFFBQVEsd0RBQUs7QUFDL0M7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0giLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90cmFuc2NhbGl0eS1hbmFseXplci8uL25vZGVfbW9kdWxlcy9wYXRoLXNvdXJjZS9yZXF1ZXN0LmpzPzFlNzEiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IGFycmF5IGZyb20gXCJhcnJheS1zb3VyY2VcIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24odXJsKSB7XG4gIHJldHVybiBuZXcgUHJvbWlzZShmdW5jdGlvbihyZXNvbHZlLCByZWplY3QpIHtcbiAgICB2YXIgcmVxdWVzdCA9IG5ldyBYTUxIdHRwUmVxdWVzdDtcbiAgICByZXF1ZXN0LnJlc3BvbnNlVHlwZSA9IFwiYXJyYXlidWZmZXJcIjtcbiAgICByZXF1ZXN0Lm9ubG9hZCA9IGZ1bmN0aW9uKCkgeyByZXNvbHZlKGFycmF5KHJlcXVlc3QucmVzcG9uc2UpKTsgfTtcbiAgICByZXF1ZXN0Lm9uZXJyb3IgPSByZWplY3Q7XG4gICAgcmVxdWVzdC5vbnRpbWVvdXQgPSByZWplY3Q7XG4gICAgcmVxdWVzdC5vcGVuKFwiR0VUXCIsIHVybCwgdHJ1ZSk7XG4gICAgcmVxdWVzdC5zZW5kKCk7XG4gIH0pO1xufVxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(ssr)/./node_modules/path-source/request.js\n");

/***/ })

};
;