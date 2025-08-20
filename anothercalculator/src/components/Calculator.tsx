import React, { useState, useCallback } from "react";
import calculatorImage from "../assets/calcimg.jpg"; // Adjust the path as necessary
import FloatingMathBackground from "./floatingMathBackground";

interface CalculatorState {
  display: string;
  previousValue: number | null;
  operation: string | null;
  waitingForNewValue: boolean;
  memory: number;
}

const Calculator: React.FC = () => {
  const [state, setState] = useState<CalculatorState>({
    display: "0",
    previousValue: null,
    operation: null,
    waitingForNewValue: false,
    memory: 0,
  });

  const inputNumber = useCallback((num: string) => {
    setState((prevState) => {
      if (prevState.waitingForNewValue) {
        return {
          ...prevState,
          display: num,
          waitingForNewValue: false,
        };
      }
      return {
        ...prevState,
        display: prevState.display === "0" ? num : prevState.display + num,
      };
    });
  }, []);

  const inputOperation = useCallback((nextOperation: string) => {
    setState((prevState) => {
      const inputValue = parseFloat(prevState.display);

      if (prevState.previousValue === null) {
        return {
          ...prevState,
          previousValue: inputValue,
          operation: nextOperation,
          waitingForNewValue: true,
        };
      }

      if (prevState.operation && !prevState.waitingForNewValue) {
        const currentValue = prevState.previousValue || 0;
        const newValue = performCalculation(
          currentValue,
          inputValue,
          prevState.operation
        );

        return {
          ...prevState,
          display: String(newValue),
          previousValue: newValue,
          operation: nextOperation,
          waitingForNewValue: true,
        };
      }

      return {
        ...prevState,
        operation: nextOperation,
        waitingForNewValue: true,
      };
    });
  }, []);

  const performCalculation = (
    firstValue: number,
    secondValue: number,
    operation: string
  ): number => {
    switch (operation) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "×":
        return firstValue * secondValue;
      case "÷":
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  const calculate = useCallback(() => {
    setState((prevState) => {
      const inputValue = parseFloat(prevState.display);

      if (prevState.previousValue !== null && prevState.operation) {
        const newValue = performCalculation(
          prevState.previousValue,
          inputValue,
          prevState.operation
        );
        return {
          ...prevState,
          display: String(newValue),
          previousValue: null,
          operation: null,
          waitingForNewValue: true,
        };
      }

      return prevState;
    });
  }, []);

  const clear = useCallback(() => {
    setState({
      display: "0",
      previousValue: null,
      operation: null,
      waitingForNewValue: false,
      memory: state.memory, // Keep memory intact for ON/C
    });
  }, [state.memory]);

  const clearEntry = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      display: "0",
    }));
  }, []);

  const inputDecimal = useCallback(() => {
    setState((prevState) => {
      if (prevState.waitingForNewValue) {
        return {
          ...prevState,
          display: "0.",
          waitingForNewValue: false,
        };
      }

      if (prevState.display.indexOf(".") === -1) {
        return {
          ...prevState,
          display: prevState.display + ".",
        };
      }

      return prevState;
    });
  }, []);

  const percentage = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      display: String(parseFloat(prevState.display) / 100),
    }));
  }, []);

  const squareRoot = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      display: String(Math.sqrt(parseFloat(prevState.display))),
    }));
  }, []);

  const memoryAdd = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      memory: prevState.memory + parseFloat(prevState.display),
    }));
  }, []);

  const memorySubtract = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      memory: prevState.memory - parseFloat(prevState.display),
    }));
  }, []);

  const memoryRecall = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      display: String(prevState.memory),
      waitingForNewValue: true,
    }));
  }, []);

  const changeSign = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      display: String(-parseFloat(prevState.display)),
    }));
  }, []);

  // Button style for grid layout
  const buttonStyle: React.CSSProperties = {
    backgroundColor: "transparent",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px",
    transition: "background-color 0.1s",
    fontSize: "0px",
    color: "transparent",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "35px",
  };

  const activeButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: "transparent",
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "transparent",
      }}
    >
      <div style={{ position: "relative" }}>
        {/* Calculator Background Image */}
        <img
          src={calculatorImage}
          style={{
            width: "384px",
            height: "auto",
            userSelect: "none",
          }}
          draggable={false}
        />

        {/* Display Screen Overlay */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            right: "20px",
            height: "80px",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingLeft: "16px",
            paddingRight: "3em",
            color: "white",
            fontSize: "24px",
            fontFamily: "monospace",
            backgroundColor: "transparent",
            borderRadius: "4px",
          }}
        >
          {state.display}
        </div>

        {/* Button Grid Overlay - positioned over the calculator image */}
        <div
          style={{
            position: "absolute",
            top: "185px", // Moved down more (was 130px)
            left: "25px",
            right: "25px",
            bottom: "50px",
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)", // 5 equal columns
            gridTemplateRows: "0.5fr 0.6fr 0.6fr 0.6fr 0.6fr", // OFF row perfect, others smaller
            gap: "15px", // Reduced gap to bring buttons closer together
            padding: "17px",
          }}
        >
          {/* Row 1: OFF, √, M+, M-, MRC */}
          <button style={buttonStyle} onClick={clear}>
            OFF
          </button>
          <button style={buttonStyle} onClick={squareRoot}>
            √
          </button>
          <button style={buttonStyle} onClick={memoryAdd}>
            M+
          </button>
          <button style={buttonStyle} onClick={memorySubtract}>
            M-
          </button>
          <button style={buttonStyle} onClick={memoryRecall}>
            MRC
          </button>

          {/* Row 2: +/-, 7, 8, 9, ÷ */}
          <button style={buttonStyle} onClick={changeSign}>
            +/-
          </button>
          <button style={buttonStyle} onClick={() => inputNumber("7")}>
            7
          </button>
          <button style={buttonStyle} onClick={() => inputNumber("8")}>
            8
          </button>
          <button style={buttonStyle} onClick={() => inputNumber("9")}>
            9
          </button>
          <button style={buttonStyle} onClick={() => inputOperation("÷")}>
            ÷
          </button>

          {/* Row 3: %, 4, 5, 6, × */}
          <button style={buttonStyle} onClick={percentage}>
            %
          </button>
          <button style={buttonStyle} onClick={() => inputNumber("4")}>
            4
          </button>
          <button style={buttonStyle} onClick={() => inputNumber("5")}>
            5
          </button>
          <button style={buttonStyle} onClick={() => inputNumber("6")}>
            6
          </button>
          <button style={buttonStyle} onClick={() => inputOperation("×")}>
            ×
          </button>

          {/* Row 4: ON/C, 1, 2, 3, - */}
          <button style={buttonStyle} onClick={clear}>
            ON/C
          </button>
          <button style={buttonStyle} onClick={() => inputNumber("1")}>
            1
          </button>
          <button style={buttonStyle} onClick={() => inputNumber("2")}>
            2
          </button>
          <button style={buttonStyle} onClick={() => inputNumber("3")}>
            3
          </button>
          <button style={buttonStyle} onClick={() => inputOperation("-")}>
            -
          </button>

          {/* Row 5: CE, 0, ., =, + */}
          <button style={buttonStyle} onClick={clearEntry}>
            CE
          </button>
          <button style={buttonStyle} onClick={() => inputNumber("0")}>
            0
          </button>
          <button style={buttonStyle} onClick={inputDecimal}>
            .
          </button>
          <button style={buttonStyle} onClick={calculate}>
            =
          </button>
          <button style={buttonStyle} onClick={() => inputOperation("+")}>
            +
          </button>
        </div>
      </div>

      <div
        style={{
          marginTop: "16px",
          fontSize: "14px",
          color: "#666",
          textAlign: "center",
        }}
      >
        <p>Click on the calculator buttons to perform calculations</p>
        <p style={{ fontSize: "12px", marginTop: "4px" }}>
          Memory: {state.memory !== 0 ? state.memory : "Empty"}
        </p>
      </div>
    </div>
  );
};

export default Calculator;
