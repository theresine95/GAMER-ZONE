function normalizar(texto) {

    return texto
        .toString()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase();

}

/* ==========================================
   JUEGOS MARCADOS COMO ESTRENO
========================================== */

const ESTRENOS_IDS = [

960,
947,
962,
931,
925,
927,
911,
924,
900,
953,
935,
961,
860,
928,
910,
936,
850,
852,
743,
905,
1,
389,
569,
159,
616,
471,
525,
223,
98,
942,
957,
677

];

function marcarEstrenos(juegos){

    juegos.forEach(juego=>{

        juego.nuevo = ESTRENOS_IDS.includes(juego.id);

    });

}