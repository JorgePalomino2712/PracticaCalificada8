

let usuario1= {nombre:"Jorge",edad:25,pais:"Peru",profesion:"Desarrollador",rol:"estudiante",};
let usuario2= {nombre:"Juan",edad:34,pais:"Chile",profesion:"Administrador",rol:"estudiante",};
let usuario3= {nombre:"Pedro",edad:45,pais:"Bolivia",profesion:"Contador",rol:"admin",};



function agregarUsuario({ nombre, edad, pais, ...resto } ) {
        
        let contenido = document.querySelector("#usuarios-container");

        contenido.innerHTML+=`
<div
  class="bg-gradient-to-r from-blue-400 to-indigo-500 rounded-lg overflow-hidden shadow-xl max-w-sm"
>
  <div class="p-4">
    <h2 class="text-lg font-semibold mb-2 text-white">${nombre}</h2>
    <p class="text-sm mb-4 text-white">
      Edad: ${edad}
    </p>
    <p class="text-sm mb-4 text-white">
      Pais: ${pais}
    </p>
    <p class="text-sm mb-4 text-white">
      ${JSON.stringify(resto, null, 2)}
    </p>
    
    <div class="flex justify-end space-x-4">
      
    </div>
  </div>
</div>

`
      }
      agregarUsuario(usuario1);
      agregarUsuario(usuario2);
      
let producto1={nombre:"celular",precio:900,stock:4,marca:"samsung",color:"blanco"};
let producto2={nombre:"laptop",precio:3900,stock:2,marca:"HP",color:"negro"};
let producto3={nombre:"televisor",precio:800,stock:8,marca:"LG",color:"gris"};

function renderProducto({nombre, precio,stock,...resto}) {
        let tabla=document.querySelector("#tabla-productos");
        tabla.innerHTML+=`
        <td class="border p-2">${nombre}</td>
          <td class="border">S/ ${precio}</td>
          <td class="border">${stock}</td>
          <td class="border"><p class="text-xs">${JSON.stringify(resto, null, 1)}</p></td>
          `
      }

      renderProducto(producto1);
      renderProducto(producto2);
      renderProducto(producto3);


      let tarea1={titulo:"html",descripcion:"Realizar una tabla en html",tiempo:"3 horas",}
      let tarea2={titulo:"Crear con javascript",descripcion:"crear arrays y objetos",tiempo:"2 horas",}
      let tarea3={titulo:"DOM",descripcion:"Realizar una tabla en html y cusando el DOM mostrarlo en el html",tiempo:"4 horas",}

      function agregarTarea({titulo,descripcion,...extra}) {
        let lista=document.querySelector("#lista-tareas");
        let li = document.createElement("li");
        li.innerHTML=`
        <div>
            <h4 class="font-semibold text-green-500">*${titulo}</h4>
            <p class="text-gray-600">${descripcion}</p>
          </div>
          <button class="mas bg-green-900 text-white px-3 py-1 rounded hover:bg-green-600">Ver más</button>
          `;
let verMas= li.querySelector(".mas");
verMas.addEventListener("click",()=>{
            console.log(extra);
          });
lista.appendChild(li);
          
      }

      
      agregarTarea(tarea1);
      agregarTarea(tarea2);
      agregarTarea(tarea3);
let estudiante1={
        nombre:"Jorge",
        edad:25,
        notas:[56,78,65],
    };
 let estudiante2  = {
        nombre:"Juan",
        edad:26,
        notas:[56,70,65],
    };
 let estudiante3=   {
        nombre:"David",
        edad:22,
        notas:[76,78,85],
    };



function mostrarEstudiantes(...estudiantes) {
        let tabla4=document.querySelector("#tabla-estudiantes");
        
        estudiantes.forEach(({nombre,edad,notas}) => {
            let promedio=(notas.reduce((a,b)=>a+b,0)/notas.length).toFixed(2);
            let fila=document.createElement("tr");
            fila.innerHTML = `
            <td class="border p-2">${nombre}</td>
            <td class="border">${edad}</td>
            <td class="border">${promedio}</td>
          `;
          tabla4.appendChild(fila);
        });

        
      }

      mostrarEstudiantes(estudiante1);
      mostrarEstudiantes(estudiante2);
      mostrarEstudiantes(estudiante3);


let configuracion={titulo:"Practica8", version:"1.0",autor:"Jorge",pais:"Peru"};


function configurarApp({titulo,version,...resto}) {
    let container=document.querySelector("#config-container");
    container.innerHTML=`
    <h3 class="text-xl font-bold ">${titulo}</h3>
          <p class="text-gray-700">Versión: ${version}</p>
          <pre class="bg-gray-100 text-sm p-2 rounded mt-2">${JSON.stringify(resto, null, 2)}</pre>
          
          `;

}
configurarApp(configuracion);
document.getElementById("form-config").addEventListener("submit", (e) => {
  e.preventDefault();

  
  let titulo = document.getElementById("titulo").value.trim() || configuracion.titulo;
  let version = document.getElementById("version").value.trim() || configuracion.version;
  let autor = document.getElementById("autor").value.trim() || configuracion.autor;
  let pais = document.getElementById("pais").value.trim() || configuracion.pais;
    
  configuracion = { ...configuracion, titulo, version, autor, pais };
  
  configurarApp(configuracion);

  e.target.reset();
});