  // Imagen Ejercicio 1
const imgEj1 = document.getElementById('img-ej1');
imgEj1.addEventListener('click', () => {
    imgEj1.classList.toggle('borde-rojo');
  });


  // Sumar cantidades del Ejercicio 2
  const btnSumar = document.getElementById('btn-sumar');
  const sumaVal = document.getElementById('suma-val');

  function sumarCantidades(){
    const inputs = Array.from(document.querySelectorAll('#ej2 .qty-input'));
    const total = inputs.reduce((acc, el) => acc + (parseFloat(el.value) || 0), 0);
    if (total>10)
    {   sumaVal.textContent = "Llevas demasiados stickers"; }
    else
    {   sumaVal.textContent = "llevas " + total + " stickers"; }
  }

  btnSumar?.addEventListener('click', sumarCantidades);

  
 // Verificar Password  del Ejercicio 3
  const btnVerificar = document.getElementById('btn-verificar');
  const verifyResult = document.getElementById('verify-result');

  btnVerificar?.addEventListener('click', () => {
    const values = Array.from(document.querySelectorAll('#ej3 .combo'))
      .map(c => c.value || '-')
      .join('');
    

    const passwordCorrecto1 = "911";
    const passwordCorrecto2 = "714";

    if(values === passwordCorrecto1){
      verifyResult.textContent = "Password 1 Correcto";
      verifyResult.style.color = "limegreen";
    } else {
        if(values === passwordCorrecto2){
        verifyResult.textContent = "Password 2 Correcto";
        verifyResult.style.color = "limegreen";
        } else {
        verifyResult.textContent = "Password Incorrecto";
        verifyResult.style.color = "red";
        }
    }
  });

  // Año en footer (ya lo tenías)
 document.getElementById('year').textContent = new Date().getFullYear();




