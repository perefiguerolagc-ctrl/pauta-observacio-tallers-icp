/**
 * ==========================================================================
 * LÒGICA DE L'APLICACIÓ D'OBSERVACIONS DEL MUSEU ICP
 * Desenvolupat en català, 100% offline, optimitzat per a dispositius de camp.
 * ==========================================================================
 */

// 1. ESTRUCTURA COMPLETA DE LA PAUTA D'OBSERVACIÓ
const ESTRUCTURA_PAUTA = {
    bloc1: {
        titol: "Bloc 1: Benvinguda i contextualització",
        items: [
            { id: "b1_1", text: "L’equipament disposa d’un espai còmode per acollir." },
            { id: "b1_2", text: "Es dona la benvinguda al grup." },
            { id: "b1_3", text: "Es contextualitza l’equipament patrimonial (Museu ICP)." },
            { id: "b1_4", text: "Es presenten clarament els objectius i l’estructura del taller." },
            { id: "b1_5", text: "Els objectius s’ajusten a la maduresa de l’alumnat." },
            { id: "b1_6", text: "Es convida a participar alumnat i professorat." },
            { id: "b1_7", text: "Connexió inicial amb coneixements previs de l’alumnat." }
        ]
    },
    bloc2: {
        titol: "Bloc 2: Metodologia i interacció",
        items: [
            { id: "b2_1", text: "S’identifiquen i es parteix dels coneixements previs de l’alumnat." },
            { id: "b2_2", text: "Diàleg obert i escolta activa entre educador/a i alumnat." },
            { id: "b2_3", text: "Ús de preguntes generadores de curiositat." },
            { id: "b2_4", text: "Promoció d’interès, iniciativa i creativitat." },
            { id: "b2_5", text: "Respostes obertes i presa de consciència de l’aprenentatge." },
            { id: "b2_6", text: "L’alumnat investiga o resol petits reptes científics." },
            { id: "b2_7", text: "Foment del treball cooperatiu." },
            { id: "b2_8", text: "Moments en què la veu de l’infant/alumnat guia l’activitat." },
            { id: "b2_9", text: "Promoció de l’autonomia de l’alumnat." },
            { id: "b2_10", text: "L’educador/a recull i valora aportacions espontànies." }
        ]
    },
    bloc3: {
        titol: "Bloc 3: Ús de materials i objectes",
        items: [
            { id: "b3_1", text: "Ús de materials manipulatius paleontològics com a centres d’interès (fòssils, rèpliques)." },
            { id: "b3_2", text: "Manipulació directa dels materials per part de l’alumnat." },
            { id: "b3_3", text: "Relació entre l’objecte/material i el coneixement científic." },
            { id: "b3_4", text: "Materials visuals (imatges, dibuixos, esquemes) per comprendre conceptes complexos." },
            { id: "b3_5", text: "Ús de recursos multimèdia complementaris (pantalles, sons, aplicacions)." },
            { id: "b3_6", text: "Adaptació als diferents perfils d’aprenentatge (visual, auditiu, manipulatiu)." },
            { id: "b3_7", text: "Atenció a la diversitat i adaptacions específiques per a NEE." }
        ]
    },
    bloc4: {
        titol: "Bloc 4: Interactivitat i participació",
        items: [
            { id: "b4_1", text: "Participació repartida i equilibrada (que no monopolitzin uns quants)." },
            { id: "b4_2", text: "Manipulació d’objectes per la majoria o la totalitat dels infants." },
            { id: "b4_3", text: "Treball cooperatiu real i presa de decisions en grups petits." },
            { id: "b4_4", text: "Diferències d’interactivitat segons el nivell educatiu." },
            { id: "b4_5", text: "Ús de contes/personatges per reforçar conceptes científics." },
            { id: "b4_6", text: "El relat narratiu estimula l’atenció i l’interès." },
            { id: "b4_7", text: "L’educador/a adapta la intervenció segons les aportacions del grup." },
            { id: "b4_8", text: "El professorat acompanyant participa activament durant el taller." }
        ]
    },
    bloc5: {
        titol: "Bloc 5: Integració curricular i transferència",
        items: [
            { id: "b5_1", text: "Connexió clara amb competències del currículum escolar." },
            { id: "b5_2", text: "Metodologies actives: observar, tocar, experimentar, manualitats o dibuix." }
        ]
    },
    bloc6: {
        titol: "Bloc 6: Perspectiva de gènere i coeducació",
        items: [
            { id: "b6_1", text: "Participació equilibrada segons el gènere." },
            { id: "b6_2", text: "Absència d’estereotips de gènere en assignació de rols i tasques." },
            { id: "b6_3", text: "Estratègies per compensar desigualtats detectades en el grup." },
            { id: "b6_4", text: "Llenguatge inclusiu i visibilització de totes les professions científiques (també paleontòlogues)." },
            { id: "b6_5", text: "Material escrit o gràfic amb representació diversa." }
        ]
    },
    bloc7: {
        titol: "Bloc 7: Cloenda i avaluació",
        items: [
            { id: "b7_1", text: "Espai específic per concloure l’activitat de manera ordenada." },
            { id: "b7_2", text: "Reflexió de l’alumnat verbalitzada sobre el propi aprenentatge." },
            { id: "b7_3", text: "Recollida final de preguntes, retorn o síntesi conjunta." },
            { id: "b7_4", text: "Tancament adequat del taller en temps i forma." }
        ]
    }
};

// 2. DADES DE MOSTRA (MOCK DATA) PER INICIALITZAR
const DADES_MOSTRA = [
    {
        id: "obs_1715332800000", // 10 de maig de 2026
        dataCreacio: "2026-05-10T10:00:00.000Z",
        dataModificacio: "2026-05-10T11:45:00.000Z",
        esborrany: false,
        dadesBasiques: {
            data: "2026-05-10",
            horaInici: "10:00",
            horaFi: "11:30",
            taller: "Excavació paleontològica i el treball de camp",
            grupEscolar: "5è Primària A",
            nivellEducatiu: "Primària (Cicle Superior)",
            centre: "Escola Catalunya (Sabadell)",
            educador: "Clara Pons",
            personaObservadora: "Pilar Figuerola",
            durada: "90",
            incidencies: "Cap incidència. El grup ha arribat puntual i amb moltes ganes."
        },
        puntuacions: {
            bloc1: { b1_1: 4, b1_2: 4, b1_3: 3, b1_4: 4, b1_5: 4, b1_6: 3, b1_7: 3 },
            bloc2: { b2_1: 3, b2_2: 4, b2_3: 4, b2_4: 4, b2_5: 3, b2_6: 4, b2_7: 3, b2_8: 3, b2_9: 3, b2_10: 4 },
            bloc3: { b3_1: 4, b3_2: 4, b3_3: 4, b3_4: 3, b3_5: 2, b3_6: 3, b3_7: 2 },
            bloc4: { b4_1: 3, b4_2: 4, b4_3: 3, b4_4: 3, b4_5: 2, b4_6: 3, b4_7: 4, b4_8: 3 },
            bloc5: { b5_1: 4, b5_2: 4, competenciesDescripcio: "Competències de coneixement del medi natural i mètode científic de recerca." },
            bloc6: { b6_1: 4, b6_2: 4, b6_3: 3, b6_4: 4, b6_5: 3 },
            bloc7: { b7_1: 3, b7_2: 3, b7_3: 3, b7_4: 4 }
        },
        observacionsQualitatives: {
            exemplesConcrets: "Els alumnes han col·laborat de meravella per excavar les quadrícules. Han utilitzat pinzells i espàtules amb gran cura. S'ha escoltat un alumne dir: 'Sóc un científic de veritat descobrint un dinosaure!'.",
            comentariSintesi: "Un taller excel·lent, molt actiu i manipulatiu. L'educadora ha sabut portar molt bé el ritme i connectar els fòssils amb conceptes geològics bàsics. L'únic punt a millorar és disposar de més materials adaptats per a NEE si es donés el cas."
        },
        calculs: {
            mitjanesBlocs: { bloc1: 3.57, bloc2: 3.5, bloc3: 3.14, bloc4: 3.13, bloc5: 4.0, bloc6: 3.6, bloc7: 3.25 },
            puntuacioGlobal: 3.46
        }
    },
    {
        id: "obs_1715774400000", // 15 de maig de 2026
        dataCreacio: "2026-05-15T11:00:00.000Z",
        dataModificacio: "2026-05-15T12:45:00.000Z",
        esborrany: false,
        dadesBasiques: {
            data: "2026-05-15",
            horaInici: "11:00",
            horaFi: "12:30",
            taller: "Evolució humana i fòssils d'homínids",
            grupEscolar: "4t ESO B",
            nivellEducatiu: "Secundària (ESO)",
            centre: "Institut La Romànica (Barberà del Vallès)",
            educador: "Joan Garcia",
            personaObservadora: "Pilar Figuerola",
            durada: "90",
            incidencies: "El projector digital no funcionava correctament a l'inici, s'ha perdut 5 minuts configurant-lo."
        },
        puntuacions: {
            bloc1: { b1_1: 3, b1_2: 3, b1_3: 3, b1_4: 3, b1_5: 3, b1_6: 2, b1_7: 2 },
            bloc2: { b2_1: 2, b2_2: 3, b2_3: 3, b2_4: 3, b2_5: 2, b2_6: 3, b2_7: 2, b2_8: 2, b2_9: 2, b2_10: 3 },
            bloc3: { b3_1: 4, b3_2: 3, b3_3: 3, b3_4: 3, b3_5: 1, b3_6: 2, b3_7: 2 },
            bloc4: { b4_1: 2, b4_2: 3, b4_3: 2, b4_4: 3, b4_5: 1, b4_6: 1, b4_7: 3, b4_8: 1 },
            bloc5: { b5_1: 3, b5_2: 3, competenciesDescripcio: "Competències de biologia, geologia i evolució d'espècies." },
            bloc6: { b6_1: 2, b6_2: 3, b6_3: 2, b6_4: 2, b6_5: 2 },
            bloc7: { b7_1: 2, b7_2: 2, b7_3: 2, b7_4: 2 }
        },
        observacionsQualitatives: {
            exemplesConcrets: "S'ha observat que un grup de 4 nois monopolitzaven les rèpliques dels cranis d'homínids mentre les noies només prenien notes en el dossier de paper. L'educador ha intentat redistribuir la tasca però sense insistir-hi prou.",
            comentariSintesi: "Taller correcte pel que fa a continguts teòrics i rèpliques d'alta qualitat (cranis de neandertal i sapiens), però ha resultat una mica massa acadèmic. Cal més dinamisme en el treball cooperatiu i parar molta esment a la participació per gènere, ja que s'han detectat rols molt estereotipats. La cloenda s'ha fet amb pressa."
        },
        calculs: {
            mitjanesBlocs: { bloc1: 2.71, bloc2: 2.4, bloc3: 2.57, bloc4: 2.0, bloc5: 3.0, bloc6: 2.2, bloc7: 2.0 },
            puntuacioGlobal: 2.41
        }
    }
];

// 3. ESTAT GLOBAL DE L'APLICACIÓ
let estatApp = {
    observacions: [],
    filtres: {
        cerca: "",
        taller: "",
        nivell: "",
        estat: ""
    },
    observacioActual: null, // Si estem creant o editant una
    pasActual: 0, // Pas en el formulari (0 a 9)
    edicioId: null, // ID de la observació que s'està editant (null si és nova)
    theme: "light"
};

// 4. INICIALITZACIÓ I CARREGA DE LOCALSTORAGE
document.addEventListener("DOMContentLoaded", () => {
    inicialitzarTema();
    carregarDades();
    generarFormulariPauta();
    configurarEvents();
    renderitzarDashboard();
    renderitzarLlistat();
    actualitzarFiltresDropdowns();
});

// Inicialitza el tema fosc o clar des del localStorage
function inicialitzarTema() {
    const themeGuardat = localStorage.getItem("moseu_icp_theme") || "light";
    estatApp.theme = themeGuardat;
    document.documentElement.setAttribute("data-theme", themeGuardat);
    actualitzarIconaTema();
}

function actualitzarIconaTema() {
    const btnIcon = document.querySelector(".btn-theme-toggle");
    if (btnIcon) {
        btnIcon.innerHTML = estatApp.theme === "dark" ? "☀️" : "🌙";
    }
}

// Carrega les dades del localStorage, si està buit, carrega les dades de mostra
function carregarDades() {
    const dadesGuardades = localStorage.getItem("museu_icp_observacions");
    if (dadesGuardades) {
        try {
            estatApp.observacions = JSON.parse(dadesGuardades);
        } catch (e) {
            console.error("Error analitzant dades del LocalStorage, carregant mostra...", e);
            estatApp.observacions = [...DADES_MOSTRA];
        }
    } else {
        estatApp.observacions = [...DADES_MOSTRA];
        guardarDadesARespatller();
    }
}

function guardarDadesARespatller() {
    localStorage.setItem("museu_icp_observacions", JSON.stringify(estatApp.observacions));
}

// 5. GENERAR EL FORMULARI INTERACTIU DE LA PAUTA (PAS A PAS)
function generarFormulariPauta() {
    const container = document.getElementById("pauta-steps-container");
    if (!container) return;
    
    // Netejar contingut del formulari
    container.innerHTML = "";
    
    // El pas 0 són les dades generals, s'escriu directament a l'HTML fixat.
    
    // Generar Passos 1 a 7 dinàmicament basats en la definició dels Blocs
    Object.keys(ESTRUCTURA_PAUTA).forEach((blocKey, index) => {
        const bloc = ESTRUCTURA_PAUTA[blocKey];
        const stepNum = index + 1;
        
        const stepDiv = document.createElement("div");
        stepDiv.className = `wizard-step step-${stepNum}`;
        stepDiv.id = `step-pauta-${stepNum}`;
        
        let htmlContent = `
            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--color-primary); font-size: 1.4rem; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                    <span>📊</span> ${bloc.titol}
                </h3>
                <p style="color: var(--text-muted); font-size: 0.9rem;">Puntua cadascun dels aspectes següents segons el nivell d'observació assolit al taller.</p>
            </div>
            
            <div class="pauta-list">
        `;
        
        bloc.items.forEach((item, itemIdx) => {
            htmlContent += `
                <div class="pauta-item" data-item-id="${item.id}">
                    <div class="item-content">
                        <span class="item-num">Ítem ${stepNum}.${itemIdx + 1}</span>
                        <p class="item-text">${item.text}</p>
                    </div>
                    <div class="scale-selector">
                        <button type="button" class="scale-btn" data-item-id="${item.id}" data-val="1">1<span>Gens</span></button>
                        <button type="button" class="scale-btn" data-item-id="${item.id}" data-val="2">2<span>Poc</span></button>
                        <button type="button" class="scale-btn" data-item-id="${item.id}" data-val="3">3<span>Bastant</span></button>
                        <button type="button" class="scale-btn" data-item-id="${item.id}" data-val="4">4<span>Totalment</span></button>
                    </div>
                </div>
            `;
        });
        
        // Si és el Bloc 5 (Integració curricular), afegir el camp de text de descripció de competències
        if (blocKey === "bloc5") {
            htmlContent += `
                <div class="form-group full-width" style="margin-top: 1.5rem;">
                    <label for="competenciesDescripcio">Quines competències curriculars es vinculen? (Opcional)</label>
                    <textarea id="competenciesDescripcio" rows="3" placeholder="Descriu breument quines competències del currículum escolar es treballen directament en l'activitat."></textarea>
                </div>
            `;
        }
        
        htmlContent += `</div>`;
        stepDiv.innerHTML = htmlContent;
        container.appendChild(stepDiv);
    });
    
    // El pas 8 són els comentaris qualitatius ampliats (s'escriuen dinàmicament o estan a l'HTML fixat)
    // S'ha creat a l'HTML directament el step-8 (Observacions Qualitatives) per llegibilitat.
    
    // Assignar esdeveniments de click als botons de l'escala de valoració
    document.querySelectorAll(".scale-btn").forEach(button => {
        button.addEventListener("click", (e) => {
            const btn = e.currentTarget;
            const itemId = btn.dataset.itemId;
            const val = parseInt(btn.dataset.val);
            
            // Trobar tots els botons germans del mateix ítem i treure la classe active
            const siblings = btn.parentElement.querySelectorAll(".scale-btn");
            siblings.forEach(s => s.classList.remove("active"));
            
            // Afegir active al clicat
            btn.classList.add("active");
            
            // Actualitzar el progrés global del formulari
            actualitzarProgresFormulari();
        });
    });
}

// 6. CONFIGURACIÓ DELS ESDEVENIMENTS DE L'APLICACIÓ
function configurarEvents() {
    // Canvi de Pestanyes de la Navegació Principal
    document.querySelectorAll(".nav-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            const targetView = tab.dataset.view;
            canviarVista(targetView);
        });
    });
    
    // Botó per canviar Tema Clar/Fosc
    const themeBtn = document.querySelector(".btn-theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            estatApp.theme = estatApp.theme === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", estatApp.theme);
            localStorage.setItem("moseu_icp_theme", estatApp.theme);
            actualitzarIconaTema();
            // Re-renderitzar els gràfics per ajustar colors si cal
            renderitzarDashboard();
        });
    }
    
    // Navegació de Formulsari Wizard
    const btnAnterior = document.getElementById("btn-wizard-prev");
    const btnSeguent = document.getElementById("btn-wizard-next");
    const btnGuardarEsborrany = document.getElementById("btn-wizard-draft");
    const btnFinalitzar = document.getElementById("btn-wizard-finish");
    
    if (btnAnterior) btnAnterior.addEventListener("click", anarPasAnterior);
    if (btnSeguent) btnSeguent.addEventListener("click", anarPasSeguent);
    if (btnGuardarEsborrany) btnGuardarEsborrany.addEventListener("click", () => processarGuardat(true));
    if (btnFinalitzar) btnFinalitzar.addEventListener("click", () => processarGuardat(false));
    
    // Acció de Nova Observació (Botó de dalt a la dreta del header)
    const btnNovaObs = document.getElementById("btn-nova-obs");
    if (btnNovaObs) {
        btnNovaObs.addEventListener("click", () => {
            prepararNovaObservacio();
            canviarVista("view-formulari");
        });
    }
    
    // Cerca i Filtres al llistat
    const inputCerca = document.getElementById("filter-cerca");
    const selectTaller = document.getElementById("filter-taller");
    const selectNivell = document.getElementById("filter-nivell");
    const selectEstat = document.getElementById("filter-estat");
    
    if (inputCerca) inputCerca.addEventListener("input", (e) => { estatApp.filtres.cerca = e.target.value; renderitzarLlistat(); });
    if (selectTaller) selectTaller.addEventListener("change", (e) => { estatApp.filtres.taller = e.target.value; renderitzarLlistat(); });
    if (selectNivell) selectNivell.addEventListener("change", (e) => { estatApp.filtres.nivell = e.target.value; renderitzarLlistat(); });
    if (selectEstat) selectEstat.addEventListener("change", (e) => { estatApp.filtres.estat = e.target.value; renderitzarLlistat(); });
    
    // Mòdul d'Importació/Exportació
    const btnExportCSV = document.getElementById("btn-export-csv");
    const btnExportJSON = document.getElementById("btn-export-json");
    const importArea = document.getElementById("import-drag-area");
    const fileInput = document.getElementById("import-file-input");
    
    if (btnExportCSV) btnExportCSV.addEventListener("click", exportarA_CSV);
    if (btnExportJSON) btnExportJSON.addEventListener("click", exportarA_JSON);
    
    if (importArea) {
        importArea.addEventListener("click", () => fileInput.click());
        importArea.addEventListener("dragover", (e) => { e.preventDefault(); importArea.classList.add("dragover"); });
        importArea.addEventListener("dragleave", () => importArea.classList.remove("dragover"));
        importArea.addEventListener("drop", (e) => {
            e.preventDefault();
            importArea.classList.remove("dragover");
            const files = e.dataTransfer.files;
            if (files.length > 0) processarImportacioJSON(files[0]);
        });
    }
    
    if (fileInput) {
        fileInput.addEventListener("change", (e) => {
            const files = e.target.files;
            if (files.length > 0) processarImportacioJSON(files[0]);
        });
    }
    
    // Tancar modals
    const btnCloseModal = document.querySelector(".btn-close-modal");
    const modalOverlay = document.getElementById("modal-detall");
    
    if (btnCloseModal) btnCloseModal.addEventListener("click", tancarModalDetall);
    if (modalOverlay) {
        modalOverlay.addEventListener("click", (e) => {
            if (e.target === modalOverlay) tancarModalDetall();
        });
    }
}

// Canvia la vista de la Single Page Application
function canviarVista(viewId) {
    // Ocultar totes les pestanyes i vistes
    document.querySelectorAll(".app-view").forEach(v => v.classList.remove("active"));
    document.querySelectorAll(".nav-tab").forEach(t => t.classList.remove("active"));
    
    // Activar la seleccionada
    const viewDiv = document.getElementById(viewId);
    if (viewDiv) viewDiv.classList.add("active");
    
    const tabBtn = document.querySelector(`.nav-tab[data-view="${viewId}"]`);
    if (tabBtn) tabBtn.classList.add("active");
    
    // Accions addicionals per vista
    if (viewId === "view-dashboard") {
        renderitzarDashboard();
    } else if (viewId === "view-llistat") {
        renderitzarLlistat();
        actualitzarFiltresDropdowns();
    }
}

// 7. GESTIÓ DEL WIZARD (FORMULARI PAS A PAS)
function prepararNovaObservacio() {
    estatApp.edicioId = null;
    estatApp.pasActual = 0;
    
    // Netejar tots els inputs del formulari
    document.getElementById("form-obs-data").value = new Date().toISOString().substring(0, 10);
    document.getElementById("form-obs-hora-inici").value = "09:30";
    document.getElementById("form-obs-hora-fi").value = "11:00";
    document.getElementById("form-obs-taller").value = "";
    document.getElementById("form-obs-grup").value = "";
    document.getElementById("form-obs-nivell").value = "";
    document.getElementById("form-obs-centre").value = "";
    document.getElementById("form-obs-educador").value = "";
    document.getElementById("form-obs-observador").value = "";
    document.getElementById("form-obs-durada").value = "90";
    document.getElementById("form-obs-incidencies").value = "";
    
    document.getElementById("competenciesDescripcio").value = "";
    document.getElementById("form-obs-exemples").value = "";
    document.getElementById("form-obs-sintesi").value = "";
    
    // Treure totes les seleccions dels botons de l'escala
    document.querySelectorAll(".scale-btn").forEach(btn => btn.classList.remove("active"));
    
    mostrarPas(0);
}

function prepararEdicioObservacio(obsId) {
    const obs = estatApp.observacions.find(o => o.id === obsId);
    if (!obs) return;
    
    estatApp.edicioId = obsId;
    estatApp.pasActual = 0;
    
    // Emplenar dades bàsiques
    document.getElementById("form-obs-data").value = obs.dadesBasiques.data || "";
    document.getElementById("form-obs-hora-inici").value = obs.dadesBasiques.horaInici || "";
    document.getElementById("form-obs-hora-fi").value = obs.dadesBasiques.horaFi || "";
    document.getElementById("form-obs-taller").value = obs.dadesBasiques.taller || "";
    document.getElementById("form-obs-grup").value = obs.dadesBasiques.grupEscolar || "";
    document.getElementById("form-obs-nivell").value = obs.dadesBasiques.nivellEducatiu || "";
    document.getElementById("form-obs-centre").value = obs.dadesBasiques.centre || "";
    document.getElementById("form-obs-educador").value = obs.dadesBasiques.educador || "";
    document.getElementById("form-obs-observador").value = obs.dadesBasiques.personaObservadora || "";
    document.getElementById("form-obs-durada").value = obs.dadesBasiques.durada || "";
    document.getElementById("form-obs-incidencies").value = obs.dadesBasiques.incidencies || "";
    
    if (obs.puntuacions.bloc5 && obs.puntuacions.bloc5.competenciesDescripcio) {
        document.getElementById("competenciesDescripcio").value = obs.puntuacions.bloc5.competenciesDescripcio;
    } else {
        document.getElementById("competenciesDescripcio").value = "";
    }
    
    document.getElementById("form-obs-exemples").value = obs.observacionsQualitatives.exemplesConcrets || "";
    document.getElementById("form-obs-sintesi").value = obs.observacionsQualitatives.comentariSintesi || "";
    
    // Treure seleccions prèvies i aplicar les guardades
    document.querySelectorAll(".scale-btn").forEach(btn => btn.classList.remove("active"));
    
    // Recórrer cada bloc i ítem per marcar la valoració guardada
    Object.keys(obs.puntuacions).forEach(blocKey => {
        if (blocKey === "bloc5") {
            // Saltem la descripció literària
            const valVal = obs.puntuacions.bloc5.b5_1;
            const valVal2 = obs.puntuacions.bloc5.b5_2;
            if (valVal) marcarBotoValoracio("b5_1", valVal);
            if (valVal2) marcarBotoValoracio("b5_2", valVal2);
            return;
        }
        
        const respostes = obs.puntuacions[blocKey];
        Object.keys(respostes).forEach(itemId => {
            const valor = respostes[itemId];
            marcarBotoValoracio(itemId, valor);
        });
    });
    
    mostrarPas(0);
    canviarVista("view-formulari");
}

function marcarBotoValoracio(itemId, valor) {
    const btn = document.querySelector(`.scale-btn[data-item-id="${itemId}"][data-val="${valor}"]`);
    if (btn) btn.classList.add("active");
}

function mostrarPas(idx) {
    estatApp.pasActual = idx;
    
    // Amagar tots els passos
    document.querySelectorAll(".wizard-step").forEach(step => step.classList.remove("active"));
    
    // Mostrar el pas actual
    const stepDiv = document.querySelector(`.wizard-step.step-${idx}`);
    if (stepDiv) stepDiv.classList.add("active");
    
    // Actualitzar barres de progrés i etiquetes
    actualitzarProgresFormulari();
    
    // Ajustar visibilitat de botons de navegació
    const btnAnterior = document.getElementById("btn-wizard-prev");
    const btnSeguent = document.getElementById("btn-wizard-next");
    const btnFinalitzar = document.getElementById("btn-wizard-finish");
    
    if (idx === 0) {
        btnAnterior.style.display = "none";
    } else {
        btnAnterior.style.display = "flex";
    }
    
    if (idx === 8) {
        btnSeguent.style.display = "none";
        btnFinalitzar.style.display = "flex";
    } else {
        btnSeguent.style.display = "flex";
        btnFinalitzar.style.display = "none";
    }
    
    // Scroll cap a dalt del wizard per a bona usabilitat en mòbils
    document.querySelector(".wizard-container").scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function anarPasAnterior() {
    if (estatApp.pasActual > 0) {
        mostrarPas(estatApp.pasActual - 1);
    }
}

function anarPasSeguent() {
    // Validació bàsica abans d'avançar del pas de dades bàsiques
    if (estatApp.pasActual === 0) {
        const taller = document.getElementById("form-obs-taller").value.trim();
        const observador = document.getElementById("form-obs-observador").value.trim();
        
        if (!taller || !observador) {
            mostrarAlerta("Si us plau, emplena el nom del Taller i la Persona Observadora per continuar.", "error");
            return;
        }
    }
    
    if (estatApp.pasActual < 8) {
        mostrarPas(estatApp.pasActual + 1);
    }
}

// Càlcul del progrés d'emplenament de la pauta (percentatge)
function actualitzarProgresFormulari() {
    // Comptar el total d'ítems a la pauta (41 ítems en total)
    let totalItems = 0;
    let itemsContestats = 0;
    
    Object.keys(ESTRUCTURA_PAUTA).forEach(blocKey => {
        totalItems += ESTRUCTURA_PAUTA[blocKey].items.length;
    });
    
    // Comptar quants botons tenen la classe active
    itemsContestats = document.querySelectorAll(".pauta-item .scale-btn.active").length;
    
    // Càlcul percentatge
    const percentatge = Math.round((itemsContestats / totalItems) * 100);
    
    const progressFill = document.querySelector(".progress-bar-fill");
    const progressText = document.querySelector(".progress-text");
    
    if (progressFill) progressFill.style.width = `${percentatge}%`;
    if (progressText) progressText.innerText = `${percentatge}% completat`;
}

// 8. PROCESSAR EL DESAT I EDICIÓ DE LA VALORACIÓ
function processarGuardat(esEsborrany) {
    // Recollir dades de context
    const dadesBasiques = {
        data: document.getElementById("form-obs-data").value,
        horaInici: document.getElementById("form-obs-hora-inici").value,
        horaFi: document.getElementById("form-obs-hora-fi").value,
        taller: document.getElementById("form-obs-taller").value.trim(),
        grupEscolar: document.getElementById("form-obs-grup").value.trim() || "Sense grup",
        nivellEducatiu: document.getElementById("form-obs-nivell").value || "Sense nivell",
        centre: document.getElementById("form-obs-centre").value.trim() || "Museu ICP",
        educador: document.getElementById("form-obs-educador").value.trim() || "No especificat",
        personaObservadora: document.getElementById("form-obs-observador").value.trim(),
        durada: document.getElementById("form-obs-durada").value || "90",
        incidencies: document.getElementById("form-obs-incidencies").value.trim()
    };
    
    // Validar dades obligatòries
    if (!dadesBasiques.taller || !dadesBasiques.personaObservadora) {
        mostrarAlerta("Cal especificar el Taller i l'Observador per poder desar.", "error");
        return;
    }
    
    // Recollir puntuacions
    const puntuacions = {};
    let totalPuntuacions = 0;
    let sumaPuntuacions = 0;
    const mitjanesBlocs = {};
    
    // Si no és esborrany, verificar si hi ha ítems buits
    let itemsBuitsCount = 0;
    
    Object.keys(ESTRUCTURA_PAUTA).forEach(blocKey => {
        puntuacions[blocKey] = {};
        const bloc = ESTRUCTURA_PAUTA[blocKey];
        let sumaBloc = 0;
        let itemsContestatsBloc = 0;
        
        bloc.items.forEach(item => {
            const activeBtn = document.querySelector(`.scale-btn[data-item-id="${item.id}"].active`);
            if (activeBtn) {
                const valor = parseInt(activeBtn.dataset.val);
                puntuacions[blocKey][item.id] = valor;
                sumaBloc += valor;
                itemsContestatsBloc++;
                
                sumaPuntuacions += valor;
                totalPuntuacions++;
            } else {
                itemsBuitsCount++;
            }
        });
        
        // Calcular mitjana de bloc (sobre 4.0)
        mitjanesBlocs[blocKey] = itemsContestatsBloc > 0 ? parseFloat((sumaBloc / itemsContestatsBloc).toFixed(2)) : 0;
    });
    
    // Afegir dades textuals curriculars si escau
    puntuacions.bloc5.competenciesDescripcio = document.getElementById("competenciesDescripcio").value.trim();
    
    // Si és finalitzat i queden buits, advertir
    if (!esEsborrany && itemsBuitsCount > 0) {
        const confirmar = confirm(`Queden ${itemsBuitsCount} ítems sense respondre a la pauta. Vols desar-la com a ESBORRANY en lloc de FINALITZADA?`);
        if (confirmar) {
            esEsborrany = true;
        } else {
            return; // Cancel·lar el desat per continuar responent
        }
    }
    
    // Recollir observacions qualitatives
    const observacionsQualitatives = {
        exemplesConcrets: document.getElementById("form-obs-exemples").value.trim(),
        comentariSintesi: document.getElementById("form-obs-sintesi").value.trim()
    };
    
    // Puntuació global
    const puntuacioGlobal = totalPuntuacions > 0 ? parseFloat((sumaPuntuacions / totalPuntuacions).toFixed(2)) : 0;
    
    // Crear el nou objecte o modificar l'existent
    const ara = new Date().toISOString();
    let nouId = estatApp.edicioId;
    
    const novaObservacio = {
        id: nouId || `obs_${Date.now()}`,
        dataCreacio: nouId ? (estatApp.observacions.find(o => o.id === nouId).dataCreacio || ara) : ara,
        dataModificacio: ara,
        esborrany: esEsborrany,
        dadesBasiques: dadesBasiques,
        puntuacions: puntuacions,
        observacionsQualitatives: observacionsQualitatives,
        calculs: {
            mitjanesBlocs: mitjanesBlocs,
            puntuacioGlobal: puntuacioGlobal
        }
    };
    
    if (nouId) {
        // Mode edició: substituir
        const idx = estatApp.observacions.findIndex(o => o.id === nouId);
        estatApp.observacions[idx] = novaObservacio;
    } else {
        // Mode creació: afegir
        estatApp.observacions.unshift(novaObservacio);
    }
    
    // Guardar
    guardarDadesARespatller();
    
    // Informar
    mostrarAlerta(
        esEsborrany 
            ? "Observació desada com a esborrany amb èxit." 
            : "Observació finalitzada i desada correctament.", 
        "success"
    );
    
    // Retornar al llistat
    canviarVista("view-llistat");
}

// 9. DIBUIX DE GRÀFICS DINÀMICS MITJANÇANT PURE SVG
// Dibuixa el gràfic de barres de les mitjanes dels blocs al Dashboard principal
function renderitzarGraficDashboard(mitjanesAgregades) {
    const wrapper = document.getElementById("dashboard-chart-container");
    if (!wrapper) return;
    
    const colors = {
        bloc1: estatApp.theme === "dark" ? "#60a5fa" : "#1e3a8a",
        bloc2: estatApp.theme === "dark" ? "#fb923c" : "#c2410c",
        bloc3: estatApp.theme === "dark" ? "#2dd4bf" : "#0f766e",
        bloc4: estatApp.theme === "dark" ? "#f472b6" : "#be185d",
        bloc5: estatApp.theme === "dark" ? "#a7f3d0" : "#059669",
        bloc6: estatApp.theme === "dark" ? "#c084fc" : "#7c3aed",
        bloc7: estatApp.theme === "dark" ? "#fb7185" : "#e11d48"
    };
    
    const blocsNoms = {
        bloc1: "B1: Benvinguda",
        bloc2: "B2: Metodologia",
        bloc3: "B3: Materials",
        bloc4: "B4: Interacció",
        bloc5: "B5: Currículum",
        bloc6: "B6: Gènere",
        bloc7: "B7: Cloenda"
    };
    
    // Ample i alçada dinàmica de l'SVG
    const width = 600;
    const height = 280;
    const paddingLeft = 50;
    const paddingRight = 20;
    const paddingTop = 20;
    const paddingBottom = 40;
    
    const chartWidth = width - paddingLeft - paddingRight;
    const chartHeight = height - paddingTop - paddingBottom;
    
    let svgHtml = `<svg viewBox="0 0 ${width} ${height}" style="width:100%; height:100%; font-family:var(--font-body); overflow:visible;">`;
    
    // Dibuixar línies de referència de la quadrícula (escala 1 a 4)
    for (let i = 1; i <= 4; i++) {
        const y = paddingTop + chartHeight - ((i - 1) / 3) * chartHeight;
        
        // Línia
        svgHtml += `
            <line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" 
                  stroke="var(--border-color)" stroke-width="1" stroke-dasharray="4,4" />
            <text x="${paddingLeft - 10}" y="${y + 4}" font-size="10" font-weight="700" fill="var(--text-muted)" text-anchor="end">${i}</text>
        `;
    }
    
    // Dibuixar les 7 columnes (una per a cada bloc)
    const claus = Object.keys(mitjanesAgregades);
    const colWidth = chartWidth / claus.length;
    const barWidth = colWidth * 0.6;
    
    claus.forEach((key, idx) => {
        const mitjana = mitjanesAgregades[key];
        // Calcular alçada proporcional (escala de 1 a 4)
        // Puntuació 1 és alçada 0%, Puntuació 4 és alçada 100% de gràfic
        const proporcio = mitjana >= 1 ? (mitjana - 1) / 3 : 0;
        const barHeight = proporcio * chartHeight;
        
        const x = paddingLeft + idx * colWidth + (colWidth - barWidth) / 2;
        const y = paddingTop + chartHeight - barHeight;
        const barColor = colors[key] || "var(--color-primary)";
        
        // Rectangles de les barres
        svgHtml += `
            <g class="chart-bar-group" style="cursor:pointer;">
                <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="4" fill="${barColor}">
                    <animate attributeName="height" from="0" to="${barHeight}" dur="0.8s" fill="freeze" />
                    <animate attributeName="y" from="${paddingTop + chartHeight}" to="${y}" dur="0.8s" fill="freeze" />
                </rect>
                
                <!-- Valor de text damunt la barra -->
                <text x="${x + barWidth / 2}" y="${y - 8}" font-size="12" font-weight="800" fill="var(--text-main)" text-anchor="middle">
                    ${mitjana > 0 ? mitjana.toFixed(2) : "0.0"}
                </text>
                
                <!-- Etiqueta del bloc a sota -->
                <text x="${x + barWidth / 2}" y="${height - paddingBottom + 20}" font-size="10" font-weight="600" fill="var(--text-muted)" text-anchor="middle">
                    ${blocsNoms[key] || key}
                </text>
            </g>
        `;
    });
    
    // Línia base horitzontal
    svgHtml += `
        <line x1="${paddingLeft}" y1="${paddingTop + chartHeight}" x2="${width - paddingRight}" y2="${paddingTop + chartHeight}" 
              stroke="var(--text-muted)" stroke-width="1.5" />
    `;
    
    svgHtml += `</svg>`;
    wrapper.innerHTML = svgHtml;
}

// 10. GENERAR EL DASHBOARD (CÀLCULS I RENDERS)
function renderitzarDashboard() {
    const totalObs = estatApp.observacions.filter(o => !o.esborrany).length;
    const totalDrafts = estatApp.observacions.filter(o => o.esborrany).length;
    
    // Actualitzar targetes KPI
    const kpiTotal = document.getElementById("kpi-total-obs");
    const kpiMitjana = document.getElementById("kpi-mitjana-global");
    const kpiTaller = document.getElementById("kpi-taller-popular");
    
    if (kpiTotal) kpiTotal.innerText = totalObs;
    
    // Mètriques agregades de puntuacions finalitzades
    const observacionsDone = estatApp.observacions.filter(o => !o.esborrany);
    
    let mitjanaGlobalAcumulada = 0;
    const mitjanesAgregades = { bloc1: 0, bloc2: 0, bloc3: 0, bloc4: 0, bloc5: 0, bloc6: 0, bloc7: 0 };
    const itemsComptadorValors = {}; // Per identificar punts forts i febles globals
    
    if (observacionsDone.length > 0) {
        let sumaGlobal = 0;
        
        observacionsDone.forEach(obs => {
            sumaGlobal += obs.calculs.puntuacioGlobal;
            
            // Sumar mitjanes de blocs
            Object.keys(mitjanesAgregades).forEach(key => {
                mitjanesAgregades[key] += obs.calculs.mitjanesBlocs[key] || 0;
            });
            
            // Comptar tots els ítems individuals per identificar patrons
            Object.keys(obs.puntuacions).forEach(blocKey => {
                if (blocKey === "bloc5") {
                    // Ignorar la descripció textual
                    const items = obs.puntuacions.bloc5;
                    ["b5_1", "b5_2"].forEach(itemId => {
                        const val = items[itemId];
                        if (val) {
                            if (!itemsComptadorValors[itemId]) itemsComptadorValors[itemId] = { suma: 0, count: 0 };
                            itemsComptadorValors[itemId].suma += val;
                            itemsComptadorValors[itemId].count++;
                        }
                    });
                    return;
                }
                
                const items = obs.puntuacions[blocKey];
                Object.keys(items).forEach(itemId => {
                    const val = items[itemId];
                    if (val) {
                        if (!itemsComptadorValors[itemId]) itemsComptadorValors[itemId] = { suma: 0, count: 0 };
                        itemsComptadorValors[itemId].suma += val;
                        itemsComptadorValors[itemId].count++;
                    }
                });
            });
        });
        
        // Calcular mitjanes finals
        mitjanaGlobalAcumulada = parseFloat((sumaGlobal / observacionsDone.length).toFixed(2));
        Object.keys(mitjanesAgregades).forEach(key => {
            mitjanesAgregades[key] = parseFloat((mitjanesAgregades[key] / observacionsDone.length).toFixed(2));
        });
    }
    
    if (kpiMitjana) {
        kpiMitjana.innerText = totalObs > 0 ? mitjanaGlobalAcumulada.toFixed(2) : "0.00";
    }
    
    // Taller més observat
    if (kpiTaller) {
        if (observacionsDone.length > 0) {
            const tallersComptador = {};
            observacionsDone.forEach(o => {
                const t = o.dadesBasiques.taller || "Desconegut";
                tallersComptador[t] = (tallersComptador[t] || 0) + 1;
            });
            
            let maxTaller = "";
            let maxCount = 0;
            Object.keys(tallersComptador).forEach(t => {
                if (tallersComptador[t] > maxCount) {
                    maxCount = tallersComptador[t];
                    maxTaller = t;
                }
            });
            kpiTaller.innerText = maxTaller.length > 25 ? maxTaller.substring(0, 22) + "..." : maxTaller;
        } else {
            kpiTaller.innerText = "Cap taller";
        }
    }
    
    // Renderitzar el gràfic del dashboard amb les mitjanes agregades
    renderitzarGraficDashboard(mitjanesAgregades);
    
    // Calcular punts forts i febles en general (globals del museu)
    calcularPuntsFortsiFeblesGlobals(itemsComptadorValors);
}

// Troba i renderitza els aspectes més ben puntuats (mitjana > 3.2) i àrees de millora (mitjana < 2.5) del museu
function calcularPuntsFortsiFeblesGlobals(itemsComptadorValors) {
    const strengthsList = document.getElementById("dashboard-strengths");
    const weaknessesList = document.getElementById("dashboard-weaknesses");
    
    if (!strengthsList || !weaknessesList) return;
    
    // Buidar llistats prèviament
    strengthsList.innerHTML = "";
    weaknessesList.innerHTML = "";
    
    if (Object.keys(itemsComptadorValors).length === 0) {
        strengthsList.innerHTML = "<li>Registra observacions completades per visualitzar-los.</li>";
        weaknessesList.innerHTML = "<li>Registra observacions completades per visualitzar-los.</li>";
        return;
    }
    
    // Crear una llista d'ítems amb la seva mitjana calculada
    const llistaOrdenada = [];
    
    Object.keys(itemsComptadorValors).forEach(itemId => {
        const dades = itemsComptadorValors[itemId];
        const mitjana = dades.suma / dades.count;
        
        // Trobar el text literari de l'ítem a la Pauta
        let textItem = "Ítem desconegut";
        Object.keys(ESTRUCTURA_PAUTA).forEach(blocKey => {
            const trobat = ESTRUCTURA_PAUTA[blocKey].items.find(i => i.id === itemId);
            if (trobat) textItem = trobat.text;
        });
        
        llistaOrdenada.push({
            id: itemId,
            text: textItem,
            mitjana: mitjana
        });
    });
    
    // Ordenar de major a menor mitjana
    llistaOrdenada.sort((a, b) => b.mitjana - a.mitjana);
    
    // Punts forts (Top 3 amb mitjana >= 3.0)
    const puntsForts = llistaOrdenada.filter(item => item.mitjana >= 3.0).slice(0, 3);
    // Punts febles (Bottom 3 amb mitjana < 3.0)
    const puntsFebles = [...llistaOrdenada].reverse().filter(item => item.mitjana < 3.0).slice(0, 3);
    
    if (puntsForts.length > 0) {
        puntsForts.forEach(pf => {
            const li = document.createElement("li");
            li.innerHTML = `<strong>★ ${pf.mitjana.toFixed(2)}</strong>: ${pf.text}`;
            strengthsList.appendChild(li);
        });
    } else {
        strengthsList.innerHTML = "<li>Cap ítem assoleix una mitjana excel·lent (&gt;= 3.0) de moment.</li>";
    }
    
    if (puntsFebles.length > 0) {
        puntsFebles.forEach(pf => {
            const li = document.createElement("li");
            li.innerHTML = `<strong>⚠️ ${pf.mitjana.toFixed(2)}</strong>: ${pf.text}`;
            weaknessesList.appendChild(li);
        });
    } else {
        weaknessesList.innerHTML = "<li>Excel·lent! No s'han detectat punts especialment crítics (&lt; 3.0).</li>";
    }
}

// 11. CERCA, FILTRATGE I DETALL DE LA LLISTA (GRID)
function renderitzarLlistat() {
    const grid = document.getElementById("observacions-grid");
    if (!grid) return;
    
    grid.innerHTML = "";
    
    // Filtrar observacions segons estat dels selectors
    const resultats = estatApp.observacions.filter(obs => {
        // Filtre de text de cerca (cerca en taller, centre, educador o observador)
        const cercaLow = estatApp.filtres.cerca.toLowerCase();
        const coincideixCerca = !cercaLow || 
            (obs.dadesBasiques.taller && obs.dadesBasiques.taller.toLowerCase().includes(cercaLow)) ||
            (obs.dadesBasiques.centre && obs.dadesBasiques.centre.toLowerCase().includes(cercaLow)) ||
            (obs.dadesBasiques.educador && obs.dadesBasiques.educador.toLowerCase().includes(cercaLow)) ||
            (obs.dadesBasiques.personaObservadora && obs.dadesBasiques.personaObservadora.toLowerCase().includes(cercaLow));
            
        // Filtre per taller exactament
        const coincideixTaller = !estatApp.filtres.taller || obs.dadesBasiques.taller === estatApp.filtres.taller;
        
        // Filtre per nivell educatiu
        const coincideixNivell = !estatApp.filtres.nivell || obs.dadesBasiques.nivellEducatiu === estatApp.filtres.nivell;
        
        // Filtre per estat (esborrany/finalitzat)
        let coincideixEstat = true;
        if (estatApp.filtres.estat === "draft") {
            coincideixEstat = obs.esborrany === true;
        } else if (estatApp.filtres.estat === "done") {
            coincideixEstat = obs.esborrany === false;
        }
        
        return coincideixCerca && coincideixTaller && coincideixNivell && coincideixEstat;
    });
    
    if (resultats.length === 0) {
        grid.innerHTML = `
            <div class="no-data" style="grid-column: 1/-1;">
                <div class="no-data-icon">🔍</div>
                <h3>No s'ha trobat cap observació</h3>
                <p>Prova de relaxar els criteris de cerca o afegeix un nou registre.</p>
            </div>
        `;
        return;
    }
    
    // Pintar targetes
    resultats.forEach(obs => {
        const cardClass = obs.esborrany ? "draft-card" : "done-card";
        const badgeText = obs.esborrany ? "Esborrany" : "Finalitzat";
        const badgeClass = obs.esborrany ? "draft" : "done";
        
        const dataFormatejada = obs.dadesBasiques.data 
            ? new Date(obs.dadesBasiques.data).toLocaleDateString('ca-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })
            : "Data desconeguda";
            
        const scoreVal = obs.calculs.puntuacioGlobal;
        let scoreClass = "low";
        if (scoreVal >= 3.0) {
            scoreClass = "high";
        } else if (scoreVal >= 2.0) {
            scoreClass = "mid";
        }
        
        const div = document.createElement("div");
        div.className = `obs-card ${cardClass}`;
        div.innerHTML = `
            <span class="obs-card-badge ${badgeClass}">${badgeText}</span>
            <div class="obs-card-header">
                <h4>${obs.dadesBasiques.taller}</h4>
                <p>${dataFormatejada} | ${obs.dadesBasiques.centre}</p>
            </div>
            
            <div class="obs-card-details">
                <span><strong>Nivell:</strong> ${obs.dadesBasiques.nivellEducatiu}</span>
                <span><strong>Grup:</strong> ${obs.dadesBasiques.grupEscolar}</span>
                <span><strong>Educador/a:</strong> ${obs.dadesBasiques.educador}</span>
                <span><strong>Observador/a:</strong> ${obs.dadesBasiques.personaObservadora}</span>
            </div>
            
            <div class="obs-card-scores">
                <div class="obs-score-global">
                    <div class="score-badge ${scoreClass}">${scoreVal > 0 ? scoreVal.toFixed(2) : "N/A"}</div>
                    <div>
                        <div class="score-label">Mitjana Global</div>
                        <div style="font-size: 0.7rem; color: var(--text-muted); font-weight:700;">escala 1 a 4</div>
                    </div>
                </div>
            </div>
            
            <div class="obs-card-actions">
                <button type="button" class="btn-icon" title="Veure resum detallat" onclick="mostrarModalDetall('${obs.id}')">👁️</button>
                <button type="button" class="btn-icon edit" title="Editar observació" onclick="prepararEdicioObservacio('${obs.id}')">✏️</button>
                <button type="button" class="btn-icon delete" title="Eliminar observació" onclick="eliminarObservacio('${obs.id}')">🗑️</button>
            </div>
        `;
        grid.appendChild(div);
    });
}

// Omple de forma dinàmica els menús desplegables del formulari de filtratge
function actualitzarFiltresDropdowns() {
    const selectTaller = document.getElementById("filter-taller");
    const selectNivell = document.getElementById("filter-nivell");
    
    if (!selectTaller || !selectNivell) return;
    
    // Desar valors actualment seleccionats per no perdre'ls
    const tallerSelected = estatApp.filtres.taller;
    const nivellSelected = estatApp.filtres.nivell;
    
    // Netejar i de deixar només opció "Tots"
    selectTaller.innerHTML = `<option value="">Tots els tallers</option>`;
    selectNivell.innerHTML = `<option value="">Tots els nivells</option>`;
    
    // Extreure llistes úniques
    const tallersUnics = new Set();
    const nivellsUnics = new Set();
    
    estatApp.observacions.forEach(obs => {
        if (obs.dadesBasiques.taller) tallersUnics.add(obs.dadesBasiques.taller);
        if (obs.dadesBasiques.nivellEducatiu) nivellsUnics.add(obs.dadesBasiques.nivellEducatiu);
    });
    
    // Carregar options
    tallersUnics.forEach(t => {
        const selectedAttr = t === tallerSelected ? "selected" : "";
        selectTaller.innerHTML += `<option value="${t}" ${selectedAttr}>${t}</option>`;
    });
    
    nivellsUnics.forEach(n => {
        const selectedAttr = n === nivellSelected ? "selected" : "";
        selectNivell.innerHTML += `<option value="${n}" ${selectedAttr}>${n}</option>`;
    });
}

// Elimina un element del llistat
window.eliminarObservacio = function(obsId) {
    const confirmar = confirm("Estàs completament segur de voler eliminar aquesta observació definitivament?");
    if (!confirmar) return;
    
    estatApp.observacions = estatApp.observacions.filter(o => o.id !== obsId);
    guardarDadesARespatller();
    renderitzarDashboard();
    renderitzarLlistat();
    actualitzarFiltresDropdowns();
    mostrarAlerta("Observació eliminada amb èxit.", "success");
};

// 12. FITXA COMPLETA DE DETALL (MODAL OVERLAY)
window.mostrarModalDetall = function(obsId) {
    const obs = estatApp.observacions.find(o => o.id === obsId);
    if (!obs) return;
    
    const overlay = document.getElementById("modal-detall");
    const modalTitol = document.getElementById("modal-titol-text");
    const containerDetall = document.getElementById("modal-body-content");
    
    if (!overlay || !containerDetall || !modalTitol) return;
    
    // Definir color de puntuació global
    const scoreVal = obs.calculs.puntuacioGlobal;
    let scoreClass = "low";
    if (scoreVal >= 3.0) {
        scoreClass = "high";
    } else if (scoreVal >= 2.0) {
        scoreClass = "mid";
    }
    
    // Format de data en català
    const dataFormatejada = obs.dadesBasiques.data 
        ? new Date(obs.dadesBasiques.data).toLocaleDateString('ca-ES', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })
        : "No especificada";
    
    // Establir títol del modal
    modalTitol.innerText = `Fitxa: ${obs.dadesBasiques.taller}`;
    
    // Estructurar el contingut dinàmic de la fitxa
    let html = `
        <div class="detail-header-panel">
            <div>
                <h4 style="font-size:1.4rem; color:var(--color-primary); margin-bottom: 0.5rem;">${obs.dadesBasiques.taller}</h4>
                <p style="color:var(--text-muted); font-size:0.95rem; margin-bottom: 1rem;">${dataFormatejada}</p>
                
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; font-size:0.9rem;">
                    <div><strong>Centre:</strong> ${obs.dadesBasiques.centre}</div>
                    <div><strong>Educador/a:</strong> ${obs.dadesBasiques.educador}</div>
                    <div><strong>Nivell Educatiu:</strong> ${obs.dadesBasiques.nivellEducatiu}</div>
                    <div><strong>Grup Escolar:</strong> ${obs.dadesBasiques.grupEscolar}</div>
                    <div><strong>Persona Observadora:</strong> ${obs.dadesBasiques.personaObservadora}</div>
                    <div><strong>Durada:</strong> ${obs.dadesBasiques.durada} minuts (${obs.dadesBasiques.horaInici}h - ${obs.dadesBasiques.horaFi}h)</div>
                </div>
                
                ${obs.dadesBasiques.incidencies ? `
                    <div style="margin-top: 1rem; padding: 0.75rem; background-color: var(--color-score-2-bg); border-left: 3px solid var(--color-score-2); border-radius: var(--border-radius-sm); font-size:0.85rem;">
                        <strong>Incidències de sessió:</strong> ${obs.dadesBasiques.incidencies}
                    </div>
                ` : ''}
            </div>
            
            <div class="detail-scores-summary">
                <div class="detail-score-box">
                    <h5>Mitjana Global</h5>
                    <div class="score-val" style="color: var(--color-score-${scoreVal >= 3.0 ? '4' : (scoreVal >= 2.0 ? '2' : '1')})">
                        ${scoreVal > 0 ? scoreVal.toFixed(2) : "0.00"}
                    </div>
                    <span style="font-size:0.7rem; color:var(--text-muted); font-weight:700;">escala 1 a 4</span>
                </div>
                <div class="detail-score-box">
                    <h5>Estat</h5>
                    <div style="font-size:1.1rem; font-weight:700; color:var(--color-primary); margin: 0.8rem 0;">
                        ${obs.esborrany ? "❌ Esborrany" : "✅ Finalitzat"}
                    </div>
                    <span style="font-size:0.7rem; color:var(--text-muted);">Sincronitzat</span>
                </div>
            </div>
        </div>
        
        <!-- Bloc de punts forts i àrees de millora puntuals d'aquest taller -->
        <div class="strength-weakness-panel" style="margin-bottom: 2.5rem; display:grid; grid-template-columns:1fr 1fr; gap:1.5rem;">
    `;
    
    // Trobar punts forts i febles específics d'aquesta observació (4 o <= 2)
    const puntsFortsTaller = [];
    const puntsFeblesTaller = [];
    
    Object.keys(obs.puntuacions).forEach(blocKey => {
        if (blocKey === "bloc5") {
            ["b5_1", "b5_2"].forEach(itemId => {
                const val = obs.puntuacions.bloc5[itemId];
                const text = ESTRUCTURA_PAUTA.bloc5.items.find(i => i.id === itemId).text;
                if (val === 4) puntsFortsTaller.push(text);
                if (val <= 2 && val > 0) puntsFeblesTaller.push(text);
            });
            return;
        }
        
        const items = obs.puntuacions[blocKey];
        Object.keys(items).forEach(itemId => {
            const val = items[itemId];
            let text = "";
            Object.keys(ESTRUCTURA_PAUTA).forEach(bk => {
                const trobat = ESTRUCTURA_PAUTA[bk].items.find(i => i.id === itemId);
                if (trobat) text = trobat.text;
            });
            
            if (val === 4) puntsFortsTaller.push(text);
            if (val <= 2 && val > 0) puntsFeblesTaller.push(text);
        });
    });
    
    // Punts forts
    html += `
        <div class="sw-section strengths">
            <h4>★ Punts Forts Destacats</h4>
            <ul class="sw-list">
    `;
    if (puntsFortsTaller.length > 0) {
        puntsFortsTaller.slice(0, 3).forEach(pf => {
            html += `<li>${pf}</li>`;
        });
    } else {
        html += `<li>Cap aspecte puntuat amb un 4 (Totalment).</li>`;
    }
    html += `
            </ul>
        </div>
    `;
    
    // Punts febles
    html += `
        <div class="sw-section weaknesses">
            <h4>⚠️ Oportunitats de Millora</h4>
            <ul class="sw-list">
    `;
    if (puntsFeblesTaller.length > 0) {
        puntsFeblesTaller.slice(0, 3).forEach(pf => {
            html += `<li>${pf}</li>`;
        });
    } else {
        html += `<li>Excel·lent! No hi ha cap puntuació inferior a 3 (Bastant).</li>`;
    }
    html += `
            </ul>
        </div>
        </div>
    `;
    
    // Gràfic específic del detall
    html += `
        <div class="chart-card" style="margin-bottom: 2.5rem;">
            <div class="card-header" style="margin-bottom:1rem;">
                <h3>📊 Gràfic de Puntuacions per Bloc</h3>
            </div>
            <div id="modal-chart-svg-container" style="width: 100%; height: 260px;"></div>
        </div>
    `;
    
    // Desplegar tots els ítems i les seves respostes
    html += `<div class="detail-scores-list">`;
    
    Object.keys(ESTRUCTURA_PAUTA).forEach(blocKey => {
        const bloc = ESTRUCTURA_PAUTA[blocKey];
        const mitjanaBloc = obs.calculs.mitjanesBlocs[blocKey] || 0;
        
        html += `
            <div class="detail-block-section">
                <div class="detail-block-title">
                    <span>${bloc.titol}</span>
                    <span>Mitjana: ${mitjanaBloc > 0 ? mitjanaBloc.toFixed(2) : "0.00"}</span>
                </div>
        `;
        
        bloc.items.forEach(item => {
            const puntuacio = obs.puntuacions[blocKey][item.id] || "N/A";
            
            let colorBadgeClass = "";
            let textPuntuacio = "No contestat";
            
            if (puntuacio === 1) { colorBadgeClass = "background-color: var(--color-score-1-bg); color: var(--color-score-1);"; textPuntuacio = "Gens (1)"; }
            else if (puntuacio === 2) { colorBadgeClass = "background-color: var(--color-score-2-bg); color: var(--color-score-2);"; textPuntuacio = "Poc (2)"; }
            else if (puntuacio === 3) { colorBadgeClass = "background-color: var(--color-score-3-bg); color: var(--color-score-3);"; textPuntuacio = "Bastant (3)"; }
            else if (puntuacio === 4) { colorBadgeClass = "background-color: var(--color-score-4-bg); color: var(--color-score-4);"; textPuntuacio = "Totalment (4)"; }
            
            html += `
                <div class="detail-item-row">
                    <span style="flex:1; padding-right:1rem;">${item.text}</span>
                    <span class="detail-item-score-badge" style="${colorBadgeClass}">${textPuntuacio}</span>
                </div>
            `;
        });
        
        if (blocKey === "bloc5" && obs.puntuacions.bloc5.competenciesDescripcio) {
            html += `
                <div style="margin-top: 1rem; font-size: 0.85rem; padding: 0.5rem; background-color: var(--bg-card); border-radius:4px;">
                    <strong>Competències Vinculades:</strong> ${obs.puntuacions.bloc5.competenciesDescripcio}
                </div>
            `;
        }
        
        html += `</div>`;
    });
    
    html += `</div>`; // Tancar detail-scores-list
    
    // Notes qualitatives al final
    html += `
        <div style="margin-top: 2.5rem; display:grid; grid-template-columns:1fr 1fr; gap:1.5rem;">
            <div style="background-color:var(--bg-app); border:1px solid var(--border-color); padding: 1.25rem; border-radius: var(--border-radius-md);">
                <h5 style="color:var(--color-primary); margin-bottom:0.5rem; font-weight:700; border-bottom:1px solid var(--border-color); padding-bottom:0.25rem;">📝 Exemples i diàlegs concrets</h5>
                <p style="font-size:0.9rem; white-space: pre-wrap;">${obs.observacionsQualitatives.exemplesConcrets || "Cap comentari enregistrat."}</p>
            </div>
            <div style="background-color:var(--bg-app); border:1px solid var(--border-color); padding: 1.25rem; border-radius: var(--border-radius-md);">
                <h5 style="color:var(--color-primary); margin-bottom:0.5rem; font-weight:700; border-bottom:1px solid var(--border-color); padding-bottom:0.25rem;">📌 Comentari de síntesi final</h5>
                <p style="font-size:0.9rem; white-space: pre-wrap;">${obs.observacionsQualitatives.comentariSintesi || "Cap comentari enregistrat."}</p>
            </div>
        </div>
    `;
    
    containerDetall.innerHTML = html;
    overlay.classList.add("active");
    
    // Dibuixar el gràfic del modal un cop inserit l'element al DOM
    renderitzarGraficModalDetall(obs.calculs.mitjanesBlocs);
};

function tancarModalDetall() {
    const overlay = document.getElementById("modal-detall");
    if (overlay) overlay.classList.remove("active");
}

// Dibuixa l'SVG de mitjanes per al modal de detall d'un sol taller
function renderitzarGraficModalDetall(mitjanes) {
    const wrapper = document.getElementById("modal-chart-svg-container");
    if (!wrapper) return;
    
    const colors = {
        bloc1: "#1e3a8a",
        bloc2: "#c2410c",
        bloc3: "#0f766e",
        bloc4: "#be185d",
        bloc5: "#059669",
        bloc6: "#7c3aed",
        bloc7: "#e11d48"
    };
    
    const blocsNoms = {
        bloc1: "B1: Benvinguda",
        bloc2: "B2: Metodologia",
        bloc3: "B3: Materials",
        bloc4: "B4: Interacció",
        bloc5: "B5: Currículum",
        bloc6: "B6: Gènere",
        bloc7: "B7: Cloenda"
    };
    
    const width = 800;
    const height = 240;
    const paddingLeft = 40;
    const paddingRight = 20;
    const paddingTop = 20;
    const paddingBottom = 40;
    
    const chartWidth = width - paddingLeft - paddingRight;
    const chartHeight = height - paddingTop - paddingBottom;
    
    let svgHtml = `<svg viewBox="0 0 ${width} ${height}" style="width:100%; height:100%; font-family:var(--font-body); overflow:visible;">`;
    
    // Línies horitzontals
    for (let i = 1; i <= 4; i++) {
        const y = paddingTop + chartHeight - ((i - 1) / 3) * chartHeight;
        svgHtml += `
            <line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" 
                  stroke="var(--border-color)" stroke-width="1" stroke-dasharray="4,4" />
            <text x="${paddingLeft - 10}" y="${y + 4}" font-size="10" font-weight="700" fill="var(--text-muted)" text-anchor="end">${i}</text>
        `;
    }
    
    const claus = Object.keys(mitjanes);
    const colWidth = chartWidth / claus.length;
    const barWidth = colWidth * 0.5;
    
    claus.forEach((key, idx) => {
        const mitjana = mitjanes[key] || 0;
        const proporcio = mitjana >= 1 ? (mitjana - 1) / 3 : 0;
        const barHeight = proporcio * chartHeight;
        
        const x = paddingLeft + idx * colWidth + (colWidth - barWidth) / 2;
        const y = paddingTop + chartHeight - barHeight;
        const barColor = colors[key] || "#4f46e5";
        
        svgHtml += `
            <g>
                <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="4" fill="${barColor}">
                    <animate attributeName="height" from="0" to="${barHeight}" dur="0.6s" fill="freeze" />
                    <animate attributeName="y" from="${paddingTop + chartHeight}" to="${y}" dur="0.6s" fill="freeze" />
                </rect>
                
                <text x="${x + barWidth / 2}" y="${y - 8}" font-size="11" font-weight="800" fill="var(--text-main)" text-anchor="middle">
                    ${mitjana > 0 ? mitjana.toFixed(2) : "0.00"}
                </text>
                
                <text x="${x + barWidth / 2}" y="${height - paddingBottom + 20}" font-size="10" font-weight="700" fill="var(--text-muted)" text-anchor="middle">
                    ${blocsNoms[key] || key}
                </text>
            </g>
        `;
    });
    
    svgHtml += `
        <line x1="${paddingLeft}" y1="${paddingTop + chartHeight}" x2="${width - paddingRight}" y2="${paddingTop + chartHeight}" 
              stroke="var(--text-muted)" stroke-width="1.5" />
    `;
    
    svgHtml += `</svg>`;
    wrapper.innerHTML = svgHtml;
}

// 13. IMPORTACIÓ I EXPORTACIÓ DE DADES CSV I JSON
// Exporta a un fitxer CSV compatible amb qualsevol editor (Excel, SPSS, etc.)
function exportarA_CSV() {
    if (estatApp.observacions.length === 0) {
        mostrarAlerta("No hi ha cap observació per exportar.", "error");
        return;
    }
    
    // Crear capçalera del CSV
    const headers = [
        "ID", "DataCreacio", "DataModificacio", "Estat",
        "DataTaller", "HoraInici", "HoraFi", "Taller", "GrupEscolar", "NivellEducatiu", 
        "Centre", "Educador", "Observador", "DuradaMinuts", "Incidencies",
        "Punt_Global"
    ];
    
    // Afegir totes les preguntes de la pauta al CSV
    Object.keys(ESTRUCTURA_PAUTA).forEach(blocKey => {
        ESTRUCTURA_PAUTA[blocKey].items.forEach(item => {
            headers.push(`${item.id}_${item.text.substring(0, 15).replace(/[^a-zA-Z0-9]/g, '_')}`);
        });
    });
    
    // Afegir mitjanes dels blocs
    Object.keys(ESTRUCTURA_PAUTA).forEach(blocKey => {
        headers.push(`Mitjana_${blocKey}`);
    });
    
    headers.push("Competencies_Vinculades", "Exemples_Qualitatius", "Sintesi_Final");
    
    // Crear línies de contingut
    let csvRows = [];
    csvRows.push(headers.map(h => `"${h.replace(/"/g, '""')}"`).join(","));
    
    estatApp.observacions.forEach(obs => {
        const row = [];
        
        row.push(obs.id);
        row.push(obs.dataCreacio);
        row.push(obs.dataModificacio);
        row.push(obs.esborrany ? "Esborrany" : "Finalitzat");
        
        row.push(obs.dadesBasiques.data || "");
        row.push(obs.dadesBasiques.horaInici || "");
        row.push(obs.dadesBasiques.horaFi || "");
        row.push(obs.dadesBasiques.taller || "");
        row.push(obs.dadesBasiques.grupEscolar || "");
        row.push(obs.dadesBasiques.nivellEducatiu || "");
        row.push(obs.dadesBasiques.centre || "");
        row.push(obs.dadesBasiques.educador || "");
        row.push(obs.dadesBasiques.personaObservadora || "");
        row.push(obs.dadesBasiques.durada || "");
        row.push(obs.dadesBasiques.incidencies || "");
        row.push(obs.calculs.puntuacioGlobal || 0);
        
        // Puntuacions individuals dels ítems
        Object.keys(ESTRUCTURA_PAUTA).forEach(blocKey => {
            ESTRUCTURA_PAUTA[blocKey].items.forEach(item => {
                const val = obs.puntuacions[blocKey] ? obs.puntuacions[blocKey][item.id] : "";
                row.push(val !== undefined ? val : "");
            });
        });
        
        // Mitjanes dels blocs
        Object.keys(ESTRUCTURA_PAUTA).forEach(blocKey => {
            row.push(obs.calculs.mitjanesBlocs ? obs.calculs.mitjanesBlocs[blocKey] : 0);
        });
        
        // Comentaris curriculars i qualitatius
        row.push(obs.puntuacions.bloc5 ? (obs.puntuacions.bloc5.competenciesDescripcio || "") : "");
        row.push(obs.observacionsQualitatives.exemplesConcrets || "");
        row.push(obs.observacionsQualitatives.comentariSintesi || "");
        
        // Escapar camps per a CSV
        const escapedRow = row.map(camp => {
            const campStr = String(camp);
            return `"${campStr.replace(/"/g, '""')}"`;
        });
        
        csvRows.push(escapedRow.join(","));
    });
    
    // Crear enllaç de descàrrega
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + csvRows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", encodedUri);
    downloadAnchor.setAttribute("download", `Observacions_Tallers_ICP_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);
    
    mostrarAlerta("Fitxer CSV exportat amb èxit per a anàlisi de recerca.", "success");
}

// Exporta en format JSON pur per a respatller de dades
function exportarA_JSON() {
    if (estatApp.observacions.length === 0) {
        mostrarAlerta("No hi ha cap observació per exportar.", "error");
        return;
    }
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(estatApp.observacions, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Observacions_Tallers_ICP_${new Date().toISOString().substring(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);
    
    mostrarAlerta("Dades JSON de respatller exportades amb èxit.", "success");
}

// Processa la importació d'un fitxer JSON seleccionat o arrossegat per l'usuari
function processarImportacioJSON(file) {
    if (!file.name.endsWith(".json")) {
        mostrarAlerta("Si us plau, selecciona només un fitxer vàlid amb extensió .json", "error");
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const dadesImportades = JSON.parse(event.target.result);
            
            // Validació bàsica d'estructura
            if (Array.isArray(dadesImportades) && dadesImportades.length > 0 && dadesImportades[0].hasOwnProperty("dadesBasiques")) {
                
                const confirmar = confirm(`S'han detectat ${dadesImportades.length} observacions al fitxer. Vols afegir-les a la teva sessió actual? (Els registres repetits per ID seran actualitzats)`);
                
                if (confirmar) {
                    dadesImportades.forEach(importada => {
                        const indexExistent = estatApp.observacions.findIndex(o => o.id === importada.id);
                        if (indexExistent >= 0) {
                            // Actualitzar existent
                            estatApp.observacions[indexExistent] = importada;
                        } else {
                            // Afegir nou
                            estatApp.observacions.push(importada);
                        }
                    });
                    
                    guardarDadesARespatller();
                    renderitzarDashboard();
                    renderitzarLlistat();
                    actualitzarFiltresDropdowns();
                    
                    mostrarAlerta(`S'han importat ${dadesImportades.length} registres d'observacions amb èxit.`, "success");
                }
            } else {
                mostrarAlerta("El fitxer JSON no conté l'estructura de dades d'observacions d'ICP correcte.", "error");
            }
        } catch (e) {
            console.error("Error analitzant el fitxer JSON importat:", e);
            mostrarAlerta("S'ha produït un error en analitzar el contingut del fitxer. Assegura't que no estigui malmès.", "error");
        }
    };
    reader.readAsText(file);
}

// 14. UTILITAT D'ALERTES (TOAST)
function mostrarAlerta(missatge, tipus = "success") {
    const toast = document.getElementById("toast-alerta");
    if (!toast) return;
    
    toast.className = `toast ${tipus} active`;
    
    // Text i icona
    const icon = tipus === "success" ? "✅" : (tipus === "error" ? "❌" : "ℹ️");
    toast.innerHTML = `<span>${icon}</span> ${missatge}`;
    
    // Auto-tancament als 3,5 segons
    setTimeout(() => {
        toast.classList.remove("active");
    }, 3500);
}
