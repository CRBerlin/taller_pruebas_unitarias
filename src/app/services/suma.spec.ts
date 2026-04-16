import { TestBed } from '@angular/core/testing'; //Configura e iniciiliza el entorno de pruebas. Sin eso no se puede hacer testing
import { Suma } from './suma'; //Importamos la clase que queremos probar

/*

Bloque de pruebas: Agrupa las pruebas que se quieran hacerle a la función. 
Se debe usar la palabra **describe**

Caso de prueba: Es la prueba en sí, se debe usar la palabra **it**.
*/

/*

    1. Definir el caso de pruebas con describe.
    2. Configurar su entorno con TestBed y definir el servicio a probar.
    3. Definir el caso de prueba con it.

*/

// 1.Definimos el bloque de pruebas, el nombre es el mismo que la clase a probar
describe('Probar bloque de pruebas: Método Suma', () => {
  let service: Suma; //Definimos una variable del tipo de la clase a probar

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Suma);
  });

  // 3. Definimos el caso de prueba.
  it('Debería retornar la suma de dos números positivos', () => {
    expect(service.metodoSuma(3, 2)).toBe(5); //Esperamos que el resultado de la suma sea 5
  });
  it('Debería retornar la suma de un número positivo y un número negativo', () => {
    expect(service.metodoSuma(3, -2)).toBe(1); //Esperamos que el resultado de la suma sea 1
  });
  it('Debería retornar la suma de dos números negativos', () => {
    expect(service.metodoSuma(-3, -2)).toBe(-5); //Esperamos que el resultado de la suma sea -5
  });
  it('Debería retornar cero si se suman dos números opuestos', () => {
    expect(service.metodoSuma(3, -3)).toBe(0); //Esperamos que el resultado de la suma sea 0
  });


});
