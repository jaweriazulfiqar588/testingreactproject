import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MobileCRUD() {
  const API = "https://dummyjson.com/products";

  const [data, setData] = useState([]);
  const [show, setShow] = useState();
  const [editId, setEditId] = useState();

  const [form, setForm] = useState({
    title: "",
    brand: "",
    category: ""
  });

  const navigate = useNavigate();

  const fetchData = async () => {
    const res = await fetch(API);
    const result = await res.json();
    setData(result.products);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const resetForm = () => {
    setForm({ title: "", brand: "", category: "" });
    setEditId();
  };

  const handleSave = () => {
    if (!form.title || !form.brand || !form.category) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      const updated = data.map((item) =>
        item.id === editId ? { ...item, ...form } : item
      );
      setData(updated);
    } else {
      const newItem = {
        id: Date.now(),
        ...form
      };
      setData([newItem, ...data]);
    }

    setShow(false);
    resetForm();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      setData(data.filter((item) => item.id !== id));
    }
  };

  const handleEdit = (item) => {
    setForm({
      title: item.title,
      brand: item.brand,
      category: item.category
    });
    setEditId(item.id);
    setShow(true);
  };

  return (
    <div className="container-fluid mt-3">
      <div className="d-flex justify-content-between">
        <h2>Products CRUD</h2>
        <button className="btn btn-primary" onClick={() => setShow(true)}>
          + Add Product
        </button>
      </div>

      <table className="table table-striped mt-3">
        <thead className="table-success">
          <tr>
            <th>Title</th>
            <th>Brand</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.slice(0, 10).map((item) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.brand}</td>
              <td>{item.category}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-1"
                  onClick={() => handleEdit(item)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm me-1"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
                <button
                  className="btn btn-info btn-sm"
                  onClick={() => navigate("/mobile/"+ item.title,)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {show && (
        <div className="modal show d-block">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>{editId ? "Edit Product" : "Add Product"}</h5>
                <button className="btn-close" onClick={() => setShow(false)} />
              </div>

              <div className="modal-body">
                <input
                  className="form-control mb-2"
                  placeholder="Title"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />

                <input
                  className="form-control mb-2"
                  placeholder="Brand"
                  value={form.brand}
                  onChange={(e) =>
                    setForm({ ...form, brand: e.target.value })
                  }
                />

                <input
                  className="form-control"
                  placeholder="Category"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                />
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShow(false)}
                >
                  Cancel
                </button>

                <button className="btn btn-primary" onClick={handleSave}>
                  {editId ? "Update" : "Save"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}