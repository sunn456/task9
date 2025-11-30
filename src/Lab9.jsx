import { useState } from "react";

function Lab9() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "60px", fontFamily: "Arial" }}>
      <h1>Лабораторна робота №9</h1>
      <h2>Робота з useState</h2>

      <button
        onClick={() => setShow(!show)}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          marginTop: "20px"
        }}
      >
        {show ? "Сховати текст" : "Показати текст"}
      </button>

      {show && (
        <p style={{ marginTop: "25px", fontSize: "18px" }}>
          Це текст, який можна показати або сховати за допомогою useState 😊
        </p>
      )}
    </div>
  );
}

export default Lab9;
