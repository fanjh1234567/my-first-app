import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [keyword, setKeyword] = useState("");

  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const [list, setList] = useState(() => {
    const savedList = localStorage.getItem("signupList");
    return savedList ? JSON.parse(savedList) : [];
  });

  useEffect(() => {
    localStorage.setItem("signupList", JSON.stringify(list));
  }, [list]);

  const filteredList = list.filter(
    (item) => item.name.includes(keyword) || item.phone.includes(keyword)
  );

  function getNowTime() {
    const now = new Date();
    return (
      now.getFullYear() +
      "-" +
      String(now.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(now.getDate()).padStart(2, "0") +
      " " +
      String(now.getHours()).padStart(2, "0") +
      ":" +
      String(now.getMinutes()).padStart(2, "0")
    );
  }

  // 实时校验姓名
  function handleNameChange(value) {
    setName(value);

    if (value.trim() === "") {
      setNameError("姓名不能为空");
    } else {
      setNameError("");
    }
  }

  // 实时校验手机号
  function handlePhoneChange(value) {
    setPhone(value);

    if (value.trim() === "") {
      setPhoneError("手机号不能为空");
      return;
    }

    if (!/^1[3-9]\d{9}$/.test(value)) {
      setPhoneError("手机号格式不正确");
      return;
    }

    const exists = list.some((item) => item.phone === value);

    if (exists) {
      setPhoneError("手机号已存在");
      return;
    }

    setPhoneError("");
  }

  function handleSubmit() {
    if (nameError || phoneError || name === "" || phone === "") {
      return;
    }

    const newItem = {
      id: Date.now(),
      name,
      phone,
      time: getNowTime(),
    };

    setList([...list, newItem]);
    setName("");
    setPhone("");
  }

  function handleDelete(id) {
    setList(list.filter((item) => item.id !== id));
  }

  function handleClear() {
    if (confirm("确定清空全部吗？")) {
      setList([]);
    }
  }

  return (
    <div className="container">
      <h1>预约报名系统</h1>

      <input
        className={nameError ? "input-error" : ""}
        placeholder="请输入姓名"
        value={name}
        onChange={(e) => handleNameChange(e.target.value)}
      />
      {nameError && <p className="error-text">{nameError}</p>}

      <input
        className={phoneError ? "input-error" : ""}
        placeholder="请输入手机号"
        value={phone}
        onChange={(e) => handlePhoneChange(e.target.value)}
      />
      {phoneError && <p className="error-text">{phoneError}</p>}

      <button onClick={handleSubmit}>提交报名</button>

      <h2>报名列表</h2>
      <p>当前人数：{list.length}</p>

      <input
        placeholder="搜索"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      {list.length > 0 && (
        <button className="delete-btn" onClick={handleClear}>
          清空全部
        </button>
      )}

      {filteredList.map((item) => (
        <div className="item" key={item.id}>
          <p>{item.name}</p>
          <p>{item.phone}</p>
          <p>{item.time}</p>
<p>test</p>

          <button onClick={() => handleDelete(item.id)}>删除</button>
        </div>
      ))}
    </div>
  );
}

export default App;
