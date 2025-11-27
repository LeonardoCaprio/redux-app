import { createSlice } from "@reduxjs/toolkit";

const userList = [
  {
    name: "Yousaf Khan",
    email: "yousaft1@gmail.com",
    id: 1,
  },
  {
    name: "Khalil",
    email: "Khalil@gmail.com",
    id: 2,
  },
  {
    name: "Muh. Yusuf",
    email: "yusuf@gmail.com",
    id: 3,
  },
];

const userSlice = createSlice({
  name: "user",
  initialState: userList,
  reducers: {
    addUser: (state, action) => {
      state.push(action.payload);
    },
    deleteUser: (state, action) => {
      const id = action.payload;
      const deletedUserIndex = state.findIndex(user => user.id === id);
      state.splice(deletedUserIndex, 1);
    },
    updateUser: (state, action) => {
      const { id, name, email } = action.payload;
      const updateUser = state.find((user) => user.id === Number(id));
      if (updateUser) {
        updateUser.name = name;
        updateUser.email = email;
      }
    },
  },
});

export const { addUser, deleteUser, updateUser } = userSlice.actions;
export default userSlice.reducer;
