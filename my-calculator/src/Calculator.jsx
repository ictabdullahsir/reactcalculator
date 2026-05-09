import { useState } from "react";
import "./Calculator.css";

const buttons = [
  ["AC", "+/−", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];

const ops = ["÷", "×", "−", "+"];

function compute(a, b, op) {
  a = parseFloat(a);
  b = parseFloat(b);
  if (op === "+") return a + b;
  if (op === "−") return a - b;
  if (op === "×") return a * b;
  if (op === "÷") return b === 0 ? null : a / b;
}

function fmt(n) {
  if (n === null) return "Error";
  const s = +n.toPrecision(10);
  return String(s);
}

export default function Calculator() {
  const [cur, setCur] = useState("0");
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [reset, setReset] = useState(false);
  const [expr, setExpr] = useState("");

  const display = (() => {
    if (cur === "Error") return "Error";
    const val = parseFloat(cur);
    if (isNaN(val)) return cur;
    if (cur.endsWith(".")) return cur;
    if (cur.includes(".")) {
      const dec = cur.split(".")[1];
      return val.toLocaleString("en-US", {
        minimumFractionDigits: dec.length,
        maximumFractionDigits: dec.length,
      });
    }
    return val.toLocaleString("en-US");
  })();

  function handleDigit(val) {
    if (reset) {
      setCur(val === "0" ? "0" : val);
      setReset(false);
    } else {
      const next = cur === "0" ? val : cur + val;
      if (next.length <= 12) setCur(next);
    }
  }

  function handleDecimal() {
    if (reset) { setCur("0."); setReset(false); return; }
    if (!cur.includes(".")) setCur(cur + ".");
  }

  function handleOp(newOp) {
    if (prev !== null && !reset) {
      const result = compute(prev, cur, op);
      const val = result === null ? "Error" : fmt(result);
      setCur(val);
      setPrev(val);
      setExpr(val + " " + newOp);
    } else {
      setPrev(cur);
      setExpr(cur + " " + newOp);
    }
    setOp(newOp);
    setReset(true);
  }

  function handleEquals() {
    if (prev === null || op === null) return;
    const result = compute(prev, cur, op);
    const val = result === null ? "Error" : fmt(result);
    setExpr(prev + " " + op + " " + cur + " =");
    setCur(val);
    setPrev(null);
    setOp(null);
    setReset(true);
  }

  function handleClear() {
    setCur("0"); setPrev(null); setOp(null);
    setReset(false); setExpr("");
  }

  function handleSign() {
    if (cur !== "0" && cur !== "Error")
      setCur(fmt(-parseFloat(cur)));
  }

  function handlePercent() {
    if (cur !== "Error") setCur(fmt(parseFloat(cur) / 100));
  }

  function handleClick(label) {
    if (label === "AC") return handleClear();
    if (label === "+/−") return handleSign();
    if (label === "%") return handlePercent();
    if (label === "=") return handleEquals();
    if (label === ".") return handleDecimal();
    if (ops.includes(label)) return handleOp(label);
    handleDigit(label);
  }

  function btnClass(label) {
    if (label === "=") return "key eq";
    if (ops.includes(label)) return "key op";
    if (["AC", "+/−", "%"].includes(label)) return "key util";
    if (label === "0") return "key zero";
    return "key";
  }

  return (
    <div className="calc-wrap">
      <div className="calc">
        <div className="display">
          <div className="expr">{expr}</div>
          <div className="main-display">{display}</div>
        </div>
        <div className="keypad">
          {buttons.flat().map((label) => (
            <button
              key={label}
              className={btnClass(label)}
              onClick={() => handleClick(label)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}