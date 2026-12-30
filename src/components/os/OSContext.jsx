import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import { APPS } from "./apps";

const OSContext = createContext(null);
export const useOS = () => useContext(OSContext);

// "#Projects" in the URL opens that app
const appFromHash = () => {
  const id = window.location.hash.slice(1).toLowerCase();
  return APPS.some((app) => app.id === id) ? id : null;
};

const newWindow = { minimized: false, zoomed: false, payload: null };

// `order` lists open windows from back to front
const init = () => {
  const id = appFromHash() || "about";
  return { order: [id], windows: { [id]: newWindow } };
};

const toFront = (order, id) => [...order.filter((other) => other !== id), id];

const reducer = (state, { type, id, payload }) => {
  const current = state.windows[id];
  const patch = (changes, order = state.order) => ({
    order,
    windows: { ...state.windows, [id]: { ...(current || newWindow), ...changes } },
  });

  switch (type) {
    case "open":
      return patch(
        { minimized: false, ...(payload && { payload }) },
        toFront(state.order, id)
      );
    case "focus":
      if (!current || state.order[state.order.length - 1] === id) return state;
      return { ...state, order: toFront(state.order, id) };
    case "minimize":
      return current ? patch({ minimized: true }) : state;
    case "zoom":
      return current ? patch({ zoomed: !current.zoomed }) : state;
    case "close": {
      const { [id]: closed, ...windows } = state.windows;
      return { order: state.order.filter((other) => other !== id), windows };
    }
    case "closeAll":
      return { order: [], windows: {} };
    default:
      return state;
  }
};

export const OSProvider = ({ toggleTheme, children }) => {
  const [state, dispatch] = useReducer(reducer, null, init);
  const [spotlight, setSpotlight] = useState(false);

  // `payload` is handed to the app, e.g. { projectId } for Projects
  const open = useCallback(
    (id, payload) => dispatch({ type: "open", id, payload }),
    []
  );

  useEffect(() => {
    const onHashChange = () => {
      const id = appFromHash();
      if (id) open(id);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [open]);

  const value = useMemo(() => {
    const visible = state.order.filter((id) => !state.windows[id].minimized);
    return {
      ...state,
      activeId: visible[visible.length - 1] || null,
      open,
      focus: (id) => dispatch({ type: "focus", id }),
      close: (id) => dispatch({ type: "close", id }),
      minimize: (id) => dispatch({ type: "minimize", id }),
      zoom: (id) => dispatch({ type: "zoom", id }),
      closeAll: () => dispatch({ type: "closeAll" }),
      toggleTheme,
      spotlight,
      setSpotlight,
    };
  }, [state, spotlight, open, toggleTheme]);

  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
};
