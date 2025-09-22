import { useRef, useState } from "react";
import Button from "./Button.jsx";

export function Otp({ number }) {
  let boxes = [];
  const ref = useRef([]);
  const [store, setStore] = useState(Array(number).fill("")); // start with empty slots

  for (let i = 0; i < number; i++) {
    boxes.push(
      <SubOtpBox
        key={i}
        index={i}
        reference={(el) => (ref.current[i] = el)}
        onDone={() => {
          if (i < number - 1) {
            ref.current[i + 1].focus();
          }
        }}
        goBack={() => {
          if (i > 0) {
            ref.current[i - 1].focus();
          }
        }}
        onChangeValue={(val) => {
          let copy = [...store];
          copy[i] = val;
          setStore(copy);
        }}
      />
    );
  }

  // check if all boxes are filled
  const isComplete = store.every((val) => val !== "");

  return (
    <div className="flex flex-col gap-6 items-center">
      <div className="flex gap-4">{boxes}</div>

      {/* Button changes color based on isComplete */}
      <Button
        disabled={!isComplete}
        className={`px-6 py-2 rounded-lg font-bold ${
          isComplete ? "bg-green-500 text-white" : "bg-gray-400 text-gray-200"
        }`}
      >
        Continue
      </Button>
    </div>
  );
}

// Child component
function SubOtpBox({ reference, onChangeValue, onDone, goBack }) {
  return (
    <input
      maxLength={1}
      type="text"
      ref={reference}
      onChange={(e) => {
        const val = e.target.value;
        if (val.length === 1) {
          onChangeValue(val);
          onDone();
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Backspace") {
          if (e.target.value === "") {
            onChangeValue("");
            goBack();
          } else {
            onChangeValue("");
          }
        }
      }}
      className="w-[40px] h-[50px] rounded-2xl bg-customBlue outline-none text-white text-center ml-2"
    />
  );
}
