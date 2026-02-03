// src/example.js - 샘플 코드

/**
 * 두 숫자를 더합니다
 * @param {number} a - 첫 번째 숫자
 * @param {number} b - 두 번째 숫자
 * @returns {number} 두 숫자의 합
 */
function add(a, b) {
  return a + b;
}

/**
 * 두 숫자를 뺍니다
 * @param {number} a - 피감수
 * @param {number} b - 감수
 * @returns {number} 차이
 */
function subtract(a, b) {
  return a - b;
}

/**
 * 두 숫자를 곱합니다
 * @param {number} a - 첫 번째 숫자
 * @param {number} b - 두 번째 숫자
 * @returns {number} 곱
 */
function multiply(a, b) {
  return a * b;
}

/**
 * 첫 번째 숫자를 두 번째 숫자로 나눕니다
 * @param {number} a - 피제수
 * @param {number} b - 제수
 * @returns {number} 몫
 * @throws {Error} 0으로 나누려고 할 때
 */
function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

module.exports = {
  add,
  subtract,
  multiply,
  divide
};
