---
layout: post
title: "Cómo diagnosticar motor y transmisión con un iPhone e IA: Guía práctica con un DCT tricilíndrico"
lang: es
date: 2026-12-20 18:52:05
categories: Auto
tags: [Mecánica Automotriz, Prueba de Transmisión, Inspección de Usados, Análisis de Sensores]
description: "¿Vas a probar un coche de segunda mano o sospechas de patinamiento o tirones en la caja y solo tienes un iPhone? Aprende a grabar datos de sensores en marcha y usar IA para analizar el ralentí, la vibración al arrancar y posibles signos de patinamiento al cambiar de marcha, junto con los ajustes clave antes de conducir."
keywords: "iPhone prueba transmisión, IA diagnóstico coche, DCT tricilíndrico, trepidación embrague, patinamiento embrague, prueba coche usado, análisis sensores IMU"
image: /images/iphone-imu-upshift-crosscheck.webp
faq:
  - question: "¿Tengo que programar código propio para calcular el espectro de frecuencias?"
    answer: "No. Solo entrega a la IA el archivo JSON o CSV exportado desde el iPhone junto con tus notas sobre el estado del pavimento y pídele que sincronice los tiempos, analice las vibraciones y genere los gráficos."
  - question: "¿Qué limitaciones tiene usar un iPhone para esta comprobación?"
    answer: "En esta prueba real, la tasa de muestreo del acelerómetro fue de unos 100 Hz. Qué tan alto régimen de giro se pueda rastrear depende de esa tasa, del número de cilindros y de la fuente de vibración. Además, el teléfono no puede evaluar la vida útil restante del embrague, la fatiga térmica ni fugas de aceite."
  - question: "¿Por qué conviene registrar primero datos al ralentí en un semáforo en rojo?"
    answer: "Con el motor en marcha y el coche detenido hay menos interferencia de baches, lo que resulta ideal para estimar el vector de gravedad y observar las vibraciones al ralentí. Si aparece una resonancia marcada, pide revisión mecánica; un teléfono por sí solo no confirma soportes de motor vencidos."
  - question: "¿Qué tipo de vibración al arrancar se considera anormal?"
    answer: "Un tirón breve al pasar un bache o al frenar hasta detenerse no es necesariamente una avería. En cambio, si en salidas suaves sobre asfalto llano o al avanzar muy lento se repite un temblor longitudinal continuo, sí merece revisión."
  - question: "¿Cómo detectar posibles signos de patinamiento con el móvil?"
    answer: "Primero alinea la velocidad GPS con los datos de vibración y observa si la frecuencia dominante tras subir de marcha se mantiene cerca de la línea de referencia de la marcha siguiente. Si se desvía de forma sostenida y notas falta de empuje al acelerar, llévalo a un taller. Un único punto aislado no basta para diagnosticar patinamiento."
---

¿Vas a probar un coche usado y no tienes escáner de diagnóstico a mano? Sujeta bien tu **iPhone**, graba de 5 a 10 minutos de datos de sensores con una app y deja que la **IA analice y grafique** los resultados para hacer una revisión preliminar del motor y la caja de cambios.

Este método sirve para distintos números de cilindros y tipos de transmisión, aunque la lectura varía ligeramente. A continuación lo demostramos con un **coche compacto tricilíndrico con cambio de doble embrague (DCT)**.

---

## Qué puede medir un iPhone y qué no

El teléfono ayuda a detectar anomalías que merecen una revisión en taller, pero no sustituye una inspección mecánica profesional.

- ✅ **Fenómenos que puedes observar**:
  - **Ralentí del motor**: Si la frecuencia dominante de vibración es estable en parado y si existe alguna resonancia evidente.
  - **Trepitación al arrancar y a baja velocidad**: Comparar la vibración longitudinal frente a la vertical junto con el estado de la vía para ver si el temblor se repite.
  - **Indicios de posible patinamiento**: Cruzar velocidad y frecuencia dominante para comprobar si los puntos reales tras subir de marcha se desvían de forma continua de la línea de referencia.
- ❌ **Situaciones difíciles de confirmar solo con el teléfono**:
  - **Cambios a altas revoluciones y fatiga térmica**: La frecuencia de muestreo limita las frecuencias rastreables, y una prueba corta quizá no reproduzca fallos que solo surgen con el conjunto bien caliente.

> **Diferencias según el tipo de transmisión**:
> - **DCT (doble embrague) / AMT (manual automatizado)**: Las relaciones fijas permiten comparar el salto de frecuencia antes y después de cambiar de marcha para detectar posible patinamiento.
> - **Automático convencional (AT con convertidor de par)**: A baja velocidad existe un resbalamiento hidráulico normal. Si no sabes si el convertidor está bloqueado (lock-up), no juzgues patinamiento solo por las líneas de referencia.
> - **CVT (variador continuo)**: Al variar la relación de forma continua, no aplican líneas fijas por marcha, aunque sí puedes revisar vibraciones al arrancar y al ralentí.

---

## Preparación antes de la prueba: qué deben hacer conductor e iPhone

La clave para que la IA distinga entre baches del asfalto y vibraciones del coche es **fijar el móvil y anotar las incidencias del camino**.

### 1. Cuatro detalles en el iPhone
- **App y frecuencia de muestreo**: Descarga una app de registro de sensores y activa sin falta el **acelerómetro sin procesar (a 100 Hz), el giroscopio y la velocidad GPS**.
- **Ubicación y señal**: Concede permiso de «Ubicación precisa» y verifica que haya señal GPS antes de arrancar. Si la lámina solar metalizada atenúa la recepción, acércalo a una ventanilla lateral.
- **Apoyado plano y sin tocarlo**: Fíjalo sobre una superficie rígida y plana junto a la palanca de cambios; evita portavasos, llevarlo en las piernas o soportes colgantes que vibren. No lo muevas durante la grabación o la IA no podrá identificar el eje longitudinal del coche.
- **Evitar suspensión y ahorro**: Desactiva el «Modo de bajo consumo» para que iOS no reduzca la tasa de muestreo ni corte el registro a mitad de trayecto.

### 2. Dos puntos clave para el conductor
- **Seguridad ante todo**: Pulsa grabar antes de iniciar la marcha y detén la grabación tras aparcar por completo. Si hace falta tocar el móvil en ruta, que lo haga el copiloto.
- **Anotar eventos del camino**: ¿Sobre qué segundo pasaste por un bache, un reductor de velocidad, frenaste a cero o aparcaste marcha atrás? Díselo a la IA para evitar falsos positivos.

### 3. Cuatro maniobras obligatorias en la prueba
Cuando el tráfico y los límites de velocidad lo permitan, incluye estas maniobras:
1. **20–30 segundos al ralentí en un semáforo en rojo**: Da a la IA una referencia estable de gravedad y de ralentí.
2. **Varias salidas suaves y avance lento (5–15 km/h) en llano**: Permite comprobar si la vibración de la carrocería se repite.
3. **Aceleración progresiva hasta 60–70 km/h**: Hace que la caja suba de marcha en secuencia y captura cambios a velocidad constante o carga suave.
4. **Marcha atrás en una zona llana y despejada**: Detente por completo, engrana reversa, comprueba el entorno y retrocede despacio fijándote si hay un tirón brusco al engranar o vibración continua al retroceder.

---

## Tras pasar los datos a la IA: céntrate en estos 3 resultados

Entrega el archivo exportado (JSON / CSV) y tus notas del recorrido a la IA para que alinee tiempos, filtre y grafique. Si quieres dibujar las líneas de fábrica, añade **las relaciones de cada marcha, la relación final y la medida de neumáticos del eje motriz**.

### 1. Ralentí en semáforo: comprueba si la frecuencia es estable
Al ralentí, la frecuencia dominante y sus armónicos suelen mantenerse estables; su posición depende del número de cilindros y del régimen de ralentí (por ejemplo, 700–900 rpm). Si la frecuencia dominante oscila bruscamente o hay un zumbido grave marcado, conviene revisar el ralentí y los soportes del motor.

![Espectro de vibración y frecuencia dominante durante 22 segundos detenido](/images/iphone-imu-idle-spectrum.webp)
*▲ El pico azul superior muestra que la vibración más marcada de este coche en parado ronda los 22,5 Hz. La línea verde inferior varía levemente entre 22,2 y 23,0 Hz. Al probar otro coche, fíjate en si la línea verde es estable, no en obtener la misma cifra.*

### 2. Trepitación al arrancar: cruza vibración longitudinal, vertical y estado de la vía
Pide a la IA filtrar tanto la vibración longitudinal como la vertical entre **6 y 18 Hz** y graficarlas con la misma escala. Observa primero si ambas suben a la vez y compáralo con tus notas del pavimento.

![Resumen de arranques y formas de onda de vibración a baja velocidad](/images/iphone-imu-launch-waveforms.webp)
*▲ La línea roja es la vibración longitudinal y la gris la vertical (eje izquierdo). La línea azul es la aceleración longitudinal y la verde discontinua la velocidad (eje derecho). Por ejemplo, en el tramo 3 hacia los 212 s suben tanto la roja como la gris; conviene recordar si el firme estaba irregular.*

- **Sacudida puntual**: Pasar juntas de dilatación, bandas reductoras o detenerse puede dar un golpe breve. Un pico aislado no demuestra avería.
- **Merece revisión**: Si al arrancar suave en llano o avanzar muy lento aparece de forma repetida **vibración longitudinal continua casi sin movimiento vertical**, pide revisar el embrague o el actuador.

**En marcha atrás se analiza igual.** Localiza primero el tramo de reversa y comprueba si la vibración es puntual o persiste hasta detenerte.

![Velocidad estimada y espectro longitudinal/vertical al aparcar marcha atrás](/images/iphone-imu-parking-reverse.webp)
*▲ La franja sombreada entre unos 539 y 547 s indica la maniobra estimada de marcha atrás. La línea verde discontinua es la velocidad estimada a partir de la aceleración (valores negativos = retroceso). Compara la línea roja longitudinal con lo que sentiste al aparcar.*

### 3. ¿Signos de patinamiento al cambiar? Cruza velocidad y frecuencia
Primero pide a la IA alinear la velocidad GPS con los datos del acelerómetro. En esta prueba se corrigió un desfase de unos **0,5 segundos**; el retardo puede cambiar según móvil o app. Después verifica las líneas de referencia con las relaciones de fábrica y la medida de neumáticos.

![Distribución de velocidad y frecuencia de vibración con líneas de referencia estimadas](/images/iphone-imu-gear-map.webp)
*▲ Mira primero el gráfico izquierdo. Cada punto representa velocidad y frecuencia dominante en un intervalo, y las líneas discontinuas son las referencias de cada marcha estimadas a partir de los datos reales. A lo largo de una misma diagonal, a mayor velocidad, mayor frecuencia.*

![Cambio de frecuencia dominante antes y después de subir de marcha a velocidad similar](/images/iphone-imu-upshift-crosscheck.webp)
*▲ Ambos tramos sombreados rondan los 59 km/h y la mediana de frecuencia dominante baja de 30,67 Hz a 24,47 Hz. Tras ajustar la mínima diferencia de velocidad, la relación medida es 0,7981, con apenas un 0,81 % de diferencia frente a la teórica de 5.ª a 6.ª (0,8046).*

- **Cómo interpretarlo**: Alrededor de los 135 s hay un punto claramente alto, pero los puntos siguientes siguen de cerca la línea de 6.ª marcha. En este tramo **no se observan signos claros de patinamiento sostenido**, aunque eso no descarta patinamiento bajo otras condiciones de conducción.

---

> **⚠️ Atención**: Este método solo detecta una parte de las posibles anomalías y sirve como referencia para una inspección posterior. Que no aparezcan fallos en los datos no garantiza que el coche esté perfecto; mantente atento a ruidos, vibraciones o tirones durante la prueba.
