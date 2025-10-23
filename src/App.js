import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [family, setFamily] = useState([
    { id: 1, name: "الجد أحمد", surname: "مفلاح", parentId: null, age: 80 },
    { id: 2, name: "محمد", surname: "مفلاح", parentId: 1, age: 50 },
    { id: 3, name: "عدي", surname: "مفلاح", parentId: 1, age: 45 },
  ]);

  const [newMember, setNewMember] = useState({
    name: "",
    surname: "",
    parentId: "",
    age: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ name: "", surname: "", age: "" });

  const addMember = () => {
    if (!newMember.name || !newMember.surname) {
      alert("أدخل الاسم واللقب!");
      return;
    }

    const newId = family.length + 1;
    setFamily([
      ...family,
      {
        id: newId,
        name: newMember.name,
        surname: newMember.surname,
        parentId: newMember.parentId ? parseInt(newMember.parentId) : null,
        age: parseInt(newMember.age) || 0,
      },
    ]);

    setNewMember({ name: "", surname: "", parentId: "", age: "" });
  };

  const renderStars = (age) => {
    const starsCount = Math.floor(age / 20);
    return "🔥".repeat(starsCount);
  };

  const getGeneration = (member) => {
    let generation = 1;
    let parent = family.find((p) => p.id === member.parentId);
    while (parent) {
      generation++;
      parent = family.find((p) => p.id === parent.parentId);
    }
    return generation;
  };

  const handleEdit = (member) => {
    setEditingId(member.id);
    setEditData({
      name: member.name,
      surname: member.surname,
      age: member.age,
    });
  };

  const saveEdit = (id) => {
    setFamily(
      family.map((m) =>
        m.id === id
          ? { ...m, name: editData.name, surname: editData.surname, age: parseInt(editData.age) }
          : m
      )
    );
    setEditingId(null);
  };

  const renderMember = (member) => {
    const children = family.filter((f) => f.parentId === member.id);
    const generation = getGeneration(member);

    return (
      <div key={member.id} className="member">
        <div className="member-box">
          {editingId === member.id ? (
            <>
              <input
                type="text"
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              />
              <input
                type="text"
                value={editData.surname}
                onChange={(e) => setEditData({ ...editData, surname: e.target.value })}
              />
              <input
                type="number"
                value={editData.age}
                onChange={(e) => setEditData({ ...editData, age: e.target.value })}
              />
              <button onClick={() => saveEdit(member.id)}>💾 حفظ</button>
            </>
          ) : (
            <>
              <h3>
                {member.name} <span>{member.surname}</span>
              </h3>
              <p>العمر: {member.age} سنة {renderStars(member.age)}</p>
              <p className="generation">👑 الجيل رقم {generation}</p>
              <button onClick={() => handleEdit(member)}>✏️ تعديل</button>
            </>
          )}
        </div>

        {children.length > 0 && (
          <div className="children">{children.map(renderMember)}</div>
        )}
      </div>
    );
  };

  return (
    <div className="App">
      <div className="waves"></div>
      <h1>🌳 شجرة العائلة</h1>

      <div className="add-box">
        <h2>➕ إضافة فرد جديد</h2>
        <input
          type="text"
          placeholder="الاسم"
          value={newMember.name}
          onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="اللقب"
          value={newMember.surname}
          onChange={(e) =>
            setNewMember({ ...newMember, surname: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="العمر"
          value={newMember.age}
          onChange={(e) => setNewMember({ ...newMember, age: e.target.value })}
        />
        <select
          value={newMember.parentId}
          onChange={(e) =>
            setNewMember({ ...newMember, parentId: e.target.value })
          }
        >
          <option value="">بدون أب</option>
          {family.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name} {f.surname}
            </option>
          ))}
        </select>
        <button onClick={addMember}>إضافة</button>
      </div>

      <div className="tree">
        {family.filter((f) => f.parentId === null).map(renderMember)}
      </div>
    </div>
  );
}

