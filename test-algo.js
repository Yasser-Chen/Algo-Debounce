/**
 * @param {Function} fn
 * @param {number} t milliseconds
 * @return {Function}
*/
var debounce = function (fn, t) {
    var timeout = null;
    return function (...args) {
        if (timeout) {
            clearTimeout(timeout);
            timeout = null;
        }
        timeout = setTimeout(() => {
            timeout = null;
            fn(...args);
        }, t);
    }
};

const log = debounce(console.log, 1000);
log('Hello'); // cancelled
log('Hello'); // cancelled
log('Hello'); // Logged at t=100ms