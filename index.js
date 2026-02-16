class Hero{
    constructor(name, age, type){
        this.name = name
        this.age = age
        this.type = type
    }

atacar(){
    let ataque;

    switch (this.type.toLowerCase()) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque genérico";
    }
    console.log(`o ${this.type} atacou usando ${ataque}`);
    }
  }

let heroDesc = new Hero("Jurubeba", "25", "ninja")

heroDesc.atacar()