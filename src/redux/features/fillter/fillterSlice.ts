import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

export interface FillterState {
  avaibility?: boolean;
  city?: string;
  //   genre?: string;
  theater?: string[];
}

interface DataState {
  data: FillterState;
}

const initialState: DataState = {
  data: {
    avaibility: undefined,
    city: undefined,
    // genre: undefined,
    theater: undefined,
  },
};

export const fillterSlice = createSlice({
  name: "fillter",
  initialState,
  reducers: {
    setFillter: (state, action: PayloadAction<DataState>) => {
      state.data = {
        ...state.data,
        ...action.payload.data,
      };
    },
  },
});

export const {setFillter} = fillterSlice.actions;

export default fillterSlice.reducer;
