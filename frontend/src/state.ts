const state = {
  data: {
    nombre: "",
    messages: [],
  },
  listeners: [],
  getState() {
    return this.data;
  },
  setNombre(nombre: string) {
    const currentState = this.getState();
    currentState.nombre = nombre;
    this.setState(currentState);
  },
  pushMessage() {},
  setState(newState: any) {
    this.data = newState;
    for (const cb of this.listeners) {
      cb();
    }
    console.log("Soy el state he cambiado", this.data);
  },
};

export { state };
