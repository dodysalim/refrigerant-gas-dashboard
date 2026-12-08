/** KrioMetrics: traducción de presentación / presentation translation.
 * Las claves de filtros, valores numéricos y curvas no se traducen.
 * Filter keys, numeric values and pressure curves remain unchanged.
 * English catalog descriptions are editorial summaries of the original entries,
 * not verified engineering recommendations / no son recomendaciones verificadas.
 */
(() => {
  "use strict";
  const english = {
  "Mezclas":"Blends",
  ") de las características descriptivas fijas de los refrigerantes (":") from the fixed descriptive characteristics of the refrigerants (",
  "BASIC REFRIGERATION":"BASIC REFRIGERATION",
  "Basic Refrigeration System":"Basic Refrigeration System",
  "Intermediate Refrigeration System":"Intermediate Refrigeration System",
  "Industrial Refrigeration System":"Industrial Refrigeration System",
  "KrioMetrics - Analytics & Calculadora de Gases Refrigerantes": "KrioMetrics - Refrigerant Analytics & Calculator",
  "Dashboard General": "Overview Dashboard",
  "Calculadora P-T": "P-T Calculator",
  "Comparador de Gases": "Refrigerant Comparator",
  "Ciclo de Refrigeración": "Refrigeration Cycle",
  "Modelo Estrella": "Star Schema",
  "Panel de Control de Refrigeración": "Refrigeration Dashboard",
  "Análisis avanzado de 55 gases refrigerantes básicos, intermedios e industriales.": "Analysis of 55 basic, intermediate and industrial refrigerants.",
  "MODO OSCURO": "DARK MODE",
  "Gases Analizados": "Refrigerants Analyzed",
  "GWP Promedio": "Average GWP",
  "Reduciendo bajo Enmienda Kigali": "Reduction under Kigali Amendment",
  "Seguridad de Ozono (ODP = 0)": "Ozone Protection (ODP = 0)",
  "Libres de Cloro destructivo": "Zero ozone depletion potential",
  "Refrigerantes Naturales": "Natural Refrigerants",
  "GWP = 0-6 (Sostenibles)": "GWP = 0-6",
  "Filtros Avanzados": "Advanced Filters",
  "Limpiar todo": "Clear all",
  "Nivel de Aplicación": "Application Level",
  "Todos": "All",
  "Básica": "Basic",
  "Intermedia": "Intermediate",
  "Industrial": "Industrial",
  "Tipo de Compuesto": "Compound Type",
  "Todos los compuestos": "All compounds",
  "CFC (Clorofluorocarbonos)": "CFC (Chlorofluorocarbons)",
  "HCFC (Hidroclorofluorocarbonos)": "HCFC (Hydrochlorofluorocarbons)",
  "HFC (Hidrofluorocarbonos)": "HFC (Hydrofluorocarbons)",
  "HFO (Hidrofluoroolefinas)": "HFO (Hydrofluoroolefins)",
  "Mezclas HFO/HFC": "HFO/HFC Blends",
  "HC (Hidrocarburos)": "HC (Hydrocarbons)",
  "Naturales (CO2, NH3, H2O, etc.)": "Natural (CO2, NH3, H2O, etc.)",
  "Seguridad ASHRAE": "ASHRAE Safety Classification",
  "Todos los grupos": "All groups",
  "A1 (Seguridad Máxima)": "A1 (lower toxicity, no flame propagation)",
  "A2L (Ligeramente Inflamable)": "A2L (lower flammability)",
  "A2 (Moderadamente Inflamable)": "A2 (flammable)",
  "A3 (Altamente Inflamable)": "A3 (higher flammability)",
  "B1 (Tóxico No Inflamable)": "B1 (higher toxicity, no flame propagation)",
  "B2L (Tóxico Levemente Inflamable)": "B2L (higher toxicity, lower flammability)",
  "GWP Máximo": "Maximum GWP",
  "Cualquiera": "Any",
  "Punto Ebullición Máx (°C)": "Maximum Boiling Point (°C)",
  "Base de Datos de Gases": "Refrigerant Database",
  "Mostrando 55 gases": "Showing 55 refrigerants",
  "Gas ASHRAE": "ASHRAE Refrigerant",
  "Fórmula Química": "Chemical Formula",
  "Clasificación": "Classification",
  "Seguridad": "Safety Class",
  "Ebullición": "Boiling Point",
  "Aceite Primario": "Primary Lubricant",
  "Alternativas del catálogo": "Catalog Alternatives",
  "Acción": "Action",
  "Curvas de Ebullición vs Temperatura Crítica": "Boiling Point vs Critical Temperature",
  "Análisis del dominio operativo de los gases activos": "Operating range of the selected refrigerants",
  "Tipos de Compuestos Químicos": "Chemical Compound Types",
  "Distribución porcentual en el dataset": "Percentage distribution in the dataset",
  "Parámetros del Sistema": "System Parameters",
  "Seleccione el gas y la temperatura para calcular dinámicamente las presiones de saturación aplicando ecuaciones de estado.": "Select a refrigerant and temperature to estimate saturation pressures.",
  "Gas Refrigerante": "Refrigerant",
  "1,1,1,2-Tetrafluoroetano": "1,1,1,2-Tetrafluoroethane",
  "Fórmula:": "Formula:",
  "T. Crítica:": "Critical T:",
  "P. Crítica:": "Critical P:",
  "Deslizamiento (Glide):": "Temperature Glide:",
  "Temperatura de Evaporación / Condensación": "Evaporation / Condensation Temperature",
  "-50°C (Baja)": "-50°C (Low)",
  "70°C (Alta)": "70°C (High)",
  "Valores de Saturación": "Saturation Values",
  "Punto de Burbuja (Saturated Liquid)": "Bubble Point (Saturated Liquid)",
  "Temperatura a la cual comienza la ebullición del refrigerante líquido.": "Temperature at which the liquid refrigerant begins to boil.",
  "bar absoluto": "absolute bar",
  "psi absoluto": "absolute psi",
  "Punto de Rocío (Saturated Vapor)": "Dew Point (Saturated Vapor)",
  "Temperatura a la cual condensa la primera gota de vapor de refrigerante.": "Temperature at which the first drop of refrigerant vapor condenses.",
  "Fluido Supercrítico:": "Supercritical Fluid:",
  "La temperatura seleccionada supera el punto crítico del refrigerante. El gas ya no puede condensarse a fase líquida sin importar la presión aplicada.": "The selected temperature exceeds the critical point; the refrigerant cannot condense into a liquid by pressure alone.",
  "Curva de Presión vs Temperatura": "Pressure vs Temperature Curve",
  "Curva de saturación de R-134a": "R-134a saturation curve",
  "Análisis Comparativo de Sustitutos": "Refrigerant Comparison",
  "Seleccione hasta 3 gases refrigerantes para contrastar directamente sus curvas P-T y analizar la viabilidad técnica como drop-in.": "Select up to 3 refrigerants to compare P-T curves; this does not establish retrofit compatibility.",
  "Refrigerante Base / Clásico": "Base Refrigerant",
  "Opción Sustituto 1": "Alternative 1",
  "Opción Sustituto 2": "Alternative 2",
  "Especificaciones Técnicas Comparadas": "Technical Specifications",
  "Propiedad": "Property",
  "Gas 1": "Refrigerant 1",
  "Gas 2": "Refrigerant 2",
  "Gas 3": "Refrigerant 3",
  "Tipo Compuesto": "Compound Type",
  "Grupo Seguridad": "Safety Group",
  "Lubricante Primario": "Primary Lubricant",
  "Punto Ebullición (1 atm)": "Boiling Point (1 atm)",
  "Temperatura Crítica": "Critical Temperature",
  "ODP (Ozono)": "ODP (Ozone)",
  "GWP (Clima)": "GWP (Climate)",
  "Superposición de Curvas de Presión de Burbuja": "Bubble Pressure Curve Overlay",
  "Visualización del deslizamiento de presión y compatibilidad operativa": "Visualization of pressure differences and operating ranges",
  "Monitoreo de Ciclo de Compresión": "Compression Cycle Monitoring",
  "Visualice cómo se distribuyen las presiones en un ciclo termodinámico estándar de 4 etapas utilizando el gas y la temperatura seleccionados.": "Visualize pressure distribution in a four-stage thermodynamic cycle using the selected refrigerant and temperatures.",
  "Evaporador (Baja)": "Evaporator (Low Side)",
  "Condensador (Alta)": "Condenser (High Side)",
  "Parámetros de Operación": "Operating Parameters",
  "Presión de Baja": "Low-side Pressure",
  "Presión de Alta": "High-side Pressure",
  "Relación de Compresión (P_high / P_low)": "Compression Ratio (P_high / P_low)",
  "Relación calculada con las presiones absolutas del modelo; consulta las especificaciones del compresor.": "Ratio calculated from model absolute pressures; consult compressor specifications.",
  "Diagrama del Sistema de Compresión": "Compression System Diagram",
  "Compresor": "Compressor",
  "Condensador": "Condenser",
  "Expansión": "Expansion",
  "Caída de Presión": "Pressure Drop",
  "Evaporador": "Evaporator",
  "Descarga (Vapor Alta)": "Discharge (High-pressure Vapor)",
  "Líquido de Alta": "High-pressure Liquid",
  "Baja Presión Mezcla": "Low-pressure Mixture",
  "Succión (Vapor Baja)": "Suction (Low-pressure Vapor)",
  "Esquema Estrella de Base de Datos": "Database Star Schema",
  "Estructuración relacional para optimización analítica de gases y curvas termodinámicas.": "Relational structure for refrigerant and thermodynamic curve analytics.",
  "Documentación del Modelo de Datos": "Data Model Documentation",
  "1. Hechos vs Dimensiones": "1. Facts vs Dimensions",
  "Este diseño separa las métricas operativas de alta cardinalidad (las presiones en bar y psi medidas a múltiples temperaturas, que suman": "This design separates high-cardinality operating metrics (pressures in bar and psi at multiple temperatures, totaling",
  "2,750 filas de hechos": "2,750 fact rows",
  ") de las características descriptivas fijas de los refrigerantes (;": ") from the fixed descriptive characteristics of the refrigerants (",
  "55 registros en la dimensión refrigerantes": "55 records in the refrigerant dimension",
  "2. Optimización Analytical / OLAP": "2. Analytical / OLAP Optimization",
  "En lugar de realizar costosos cálculos químicos e integrales numéricas en caliente, el Modelo Estrella precalcula y guarda los hechos P-T mediante el script ETL en Python. Esto permite que el cliente realice consultas instantáneas con coste de búsqueda O(1) cruzando llaves surrogadas enteras.": "Instead of performing costly calculations at runtime, the star schema precomputes and stores P-T facts through the Python ETL script, allowing lookup via integer surrogate keys.",
  "3. Integridad Referencial y Claves": "3. Referential Integrity and Keys",
  "La tabla de hechos combina una clave primaria compuesta por las llaves ajenas": "The fact table uses a composite primary key built from foreign keys",
  ", garantizando que no existan registros redundantes para un mismo punto operativo y fase.": ", preventing redundant records for the same operating point and phase.",
  "Fórmula": "Formula",
  "GWP (PCG)": "GWP",
  "ODP (PAO)": "ODP",
  "Descripción General": "Overview",
  "Cargando...": "Loading...",
  "🔄 Alternativas registradas en el catálogo": "🔄 Alternatives Listed in the Catalog",
  "Alternativas documentadas; no implican compatibilidad directa.": "Catalog entries do not establish direct compatibility.",
  "Ventajas / Pros": "Advantages / Pros",
  "Desventajas / Contras": "Disadvantages / Cons",
  "Lubricante Recomendado": "Catalog Lubricant",
  "Estatus Regulatorio": "Regulatory Status",
  "Sustitutos / Alternativas de Reemplazo": "Catalog Alternatives",
  "Calculadora Presión - Temperatura": "Pressure–Temperature Calculator",
  "Cálculo en tiempo real de presiones de saturación aplicando termodinámica analítica.": "Interactive saturation pressure estimates.",
  "Comparador Termodinámico de Gases": "Thermodynamic Refrigerant Comparator",
  "Compare curvas de presión y métricas ecológicas lado a lado.": "Compare pressure curves and environmental metrics side by side.",
  "Simulador de Ciclo de Refrigeración": "Refrigeration Cycle Simulator",
  "Visualización de presiones y flujos en un ciclo cerrado de compresión.": "Visualize pressures and flows in a closed compression cycle.",
  "Arquitectura del Modelo de Datos": "Data Model Architecture",
  "Esquema Estrella estructurado para analíticas de alto rendimiento OLAP.": "Star schema structured for OLAP analytics.",
  "Ningún gas coincide con los filtros aplicados.": "No refrigerants match the selected filters.",
  "Ver ficha": "View details",
  "Refrigeración Básica": "Basic Refrigeration",
  "Refrigeración Intermedia": "Intermediate Refrigeration",
  "Refrigeración Industrial": "Industrial Refrigeration",
  "Punto de Ebullición a 1 atm (°C)": "Boiling Point at 1 atm (°C)",
  "Temperatura Crítica (°C)": "Critical Temperature (°C)",
  "0.0 °C (Azeótropo/Puro)": "0.0 °C (Azeotrope/Pure)",
  "Presión de Burbuja (Líquido)": "Bubble Pressure (Liquid)",
  "Presión de Rocío (Vapor)": "Dew Pressure (Vapor)",
  "Punto de Trabajo Actual": "Current Operating Point",
  "Temperatura (°C)": "Temperature (°C)",
  "Presión Absoluta (bar)": "Absolute Pressure (bar)",
  "Buscar R-134a, R-717, R-290, fórmula...": "Search R-134a, R-717, R-290, formula...",
  "Alquilbenceno": "Alkylbenzene",
  "Mineral/Sintético": "Mineral/Synthetic",
  "Sintético": "Synthetic",
  "Ninguno": "None",
  "Proyecto educativo: datos y curvas estimadas del catálogo; no constituyen validación de ingeniería ni autorización de sustitución.": "Educational project: catalog data and estimated curves are not engineering validation or authorization to substitute refrigerants.",
  "A1 (menor toxicidad, sin propagación de llama)": "A1 (lower toxicity, no flame propagation)",
  "Seleccione hasta 3 gases para contrastar curvas P-T; esto no establece compatibilidad de sustitución.": "Select up to 3 refrigerants to compare P-T curves; this does not establish retrofit compatibility.",
  "Visualización de diferencias de presión y rangos operativos": "Visualization of pressure differences and operating ranges"
};
  const spanish = {
  "Basic": "Básica",
  "Intermediate": "Intermedia",
  "Industrial": "Industrial",
  "Blend": "Mezcla",
  "Natural": "Natural",
  "Active": "Activo",
  "Phasing Down": "Reducción gradual",
  "Phased Out": "Retirado",
  "BASIC REFRIGERATION": "REFRIGERACIÓN BÁSICA",
  "Basic Refrigeration System": "Sistema de refrigeración básica",
  "Intermediate Refrigeration System": "Sistema de refrigeración intermedia",
  "Industrial Refrigeration System": "Sistema de refrigeración industrial"
};
  const catalogEnglish = {
  "R-134a": {
    "chemical_name": "1,1,1,2-Tetrafluoroethane",
    "description": "Industry-standard legacy refrigerant for domestic, automotive and light commercial refrigeration; replaced R-12.",
    "pros": "Non-flammable, low toxicity, efficient at medium temperatures.",
    "cons": "High GWP; subject to Kigali Amendment phase-down quotas.",
    "true_replacement": "R-1234yf / R-513A",
    "chemical_formula": "CF3CH2F",
    "alternatives": "R-1234yf, R-513A, R-290"
  },
  "R-600a": {
    "chemical_name": "Isobutane",
    "description": "Natural hydrocarbon widely used in modern household refrigerators.",
    "pros": "Low environmental impact, high efficiency, smaller charge.",
    "cons": "Highly flammable (A3); special design and service precautions required.",
    "true_replacement": "None listed",
    "chemical_formula": "CH(CH3)3",
    "alternatives": "None listed"
  },
  "R-290": {
    "chemical_name": "Propane",
    "description": "High-purity propane used in small self-contained commercial refrigeration systems.",
    "pros": "Strong thermodynamic performance, very low GWP, mineral oil compatibility.",
    "cons": "Highly flammable (A3); charge is limited by applicable safety standards.",
    "true_replacement": "None listed",
    "chemical_formula": "CH3CH2CH3",
    "alternatives": "R-454C, R-455A"
  },
  "R-12": {
    "chemical_name": "Dichlorodifluoromethane",
    "description": "Historical refrigerant phased out under the Montreal Protocol for ozone depletion.",
    "pros": "Good thermodynamic performance, non-flammable, chemically stable.",
    "cons": "Very high ODP and GWP; phased out.",
    "true_replacement": "R-134a / R-437A",
    "chemical_formula": "CCl2F2",
    "alternatives": "R-134a, R-600a"
  },
  "R-401A": {
    "chemical_name": "MP39 blend (R-22/152a/124)",
    "description": "Transitional R-12 alternative for medium-temperature commercial refrigeration.",
    "pros": "Discharge pressures similar to R-12, compatibility with traditional oils containing AB.",
    "cons": "Contains R-22 and residual ozone impact; subject to phase-out.",
    "true_replacement": "R-437A / R-134a",
    "chemical_formula": "Zeotropic blend",
    "alternatives": "R-437A, R-134a"
  },
  "R-401B": {
    "chemical_name": "MP66 blend (R-22/152a/124)",
    "description": "Transitional blend for low-temperature R-12 commercial freezer systems.",
    "pros": "Higher low-temperature cooling capacity than R-401A.",
    "cons": "Residual ozone impact from HCFC content.",
    "true_replacement": "R-437A / R-404A",
    "chemical_formula": "Zeotropic blend",
    "alternatives": "R-437A, R-404A"
  },
  "R-409A": {
    "chemical_name": "FX56 blend (R-22/124/142b)",
    "description": "Historical transitional R-12 alternative in automotive and commercial service markets.",
    "pros": "Used in older commercial refrigerator retrofits.",
    "cons": "Ozone depletion and high GWP.",
    "true_replacement": "R-437A",
    "chemical_formula": "Zeotropic blend",
    "alternatives": "R-437A"
  },
  "R-413A": {
    "chemical_name": "ISCEON 49 blend",
    "description": "Chlorine-free R-12 alternative for domestic refrigeration and mobile air conditioning.",
    "pros": "Isobutane fraction supports mineral oil compatibility.",
    "cons": "R-218 content significantly increases GWP.",
    "true_replacement": "R-437A",
    "chemical_formula": "Blend R-134a/218/600a",
    "alternatives": "R-437A"
  },
  "R-426A": {
    "chemical_name": "RS-24 blend",
    "description": "R-12 alternative for domestic and commercial refrigerators using traditional lubricants.",
    "pros": "A1 classification, zero ODP.",
    "cons": "Moderate to high GWP.",
    "true_replacement": "R-134a",
    "chemical_formula": "Blend R-134a/125/600/601a",
    "alternatives": "R-134a"
  },
  "R-437A": {
    "chemical_name": "Isceon MO49 Plus blend",
    "description": "Catalog alternative to R-12 and transitional R-401A/B and R-409A blends.",
    "pros": "Designed to retain mineral oil and existing compressors in suitable systems.",
    "cons": "High GWP under European F-Gas regulations.",
    "true_replacement": "R-513A / R-1234yf",
    "chemical_formula": "Blend R-134a/125/600/601",
    "alternatives": "R-513A"
  },
  "R-600": {
    "chemical_name": "Normal butane",
    "description": "Butane used in refrigerant blends and specialized refrigerators.",
    "pros": "Low environmental impact, good mineral oil lubricity.",
    "cons": "High boiling point, flammable (A3).",
    "true_replacement": "R-600a",
    "chemical_formula": "CH3CH2CH2CH3",
    "alternatives": "R-600a"
  },
  "R-1234yf": {
    "chemical_name": "2,3,3,3-Tetrafluoropropene",
    "description": "Ultra-low-GWP HFO used as an R-134a alternative in automotive air conditioning.",
    "pros": "GWP of 1 in catalog, high efficiency, rapid atmospheric breakdown.",
    "cons": "Lower flammability (A2L); forms traces of TFA.",
    "true_replacement": "None listed",
    "chemical_formula": "CF3CF=CH2",
    "alternatives": "R-744 (CO2 en autos)"
  },
  "R-415B": {
    "chemical_name": "R-22 and R-152a blend",
    "description": "Transitional blend used in some retrofit developments.",
    "pros": "Pressure range similar to R-12 and R-134a.",
    "cons": "Flammability and residual ozone depletion.",
    "true_replacement": "R-134a",
    "chemical_formula": "Zeotropic blend",
    "alternatives": "R-134a"
  },
  "R-424A": {
    "chemical_name": "RS-44 blend",
    "description": "Developed for air conditioning and refrigeration; used in some low-temperature retrofits.",
    "pros": "Non-flammable, traditional mineral oil compatibility.",
    "cons": "High GWP.",
    "true_replacement": "R-427A / R-407C",
    "chemical_formula": "Zeotropic blend HFC",
    "alternatives": "R-407C, R-427A"
  },
  "R-513A": {
    "chemical_name": "Opteon XP10 blend (R-134a/1234yf)",
    "description": "Azeotropic blend designed as an R-134a alternative with lower GWP.",
    "pros": "A1 classification, designed for R-134a applications.",
    "cons": "GWP remains higher than natural alternatives.",
    "true_replacement": "R-290",
    "chemical_formula": "Azeotropic blend HFC/HFO",
    "alternatives": "R-290, R-1234yf"
  },
  "R-22": {
    "chemical_name": "Chlorodifluoromethane",
    "description": "Historically widely used HCFC in residential and light commercial air conditioning; phased out for new equipment in many markets.",
    "pros": "Excellent physical properties, historically low cost.",
    "cons": "Ozone depletion and high GWP.",
    "true_replacement": "R-407C / R-438A",
    "chemical_formula": "CHClF2",
    "alternatives": "R-407C, R-410A, R-427A, R-438A"
  },
  "R-410A": {
    "chemical_name": "R-32 and R-125 blend",
    "description": "Widely used in residential split and light industrial air conditioning.",
    "pros": "High cooling capacity, compact equipment due to density.",
    "cons": "Higher operating pressures than R-22, high GWP.",
    "true_replacement": "R-32 / R-454B",
    "chemical_formula": "Near-azeotropic blend",
    "alternatives": "R-32, R-454B"
  },
  "R-404A": {
    "chemical_name": "R-125/143a/134a blend",
    "description": "Formerly common in supermarket and transport refrigeration; declining under regulations.",
    "pros": "Strong performance in freezing and medium-temperature applications.",
    "cons": "Very high GWP, subject to restrictions.",
    "true_replacement": "R-448A / R-449A / R-744",
    "chemical_formula": "Zeotropic blend",
    "alternatives": "R-448A, R-449A, R-452A, R-290"
  },
  "R-407C": {
    "chemical_name": "R-32/125/134a blend",
    "description": "R-22 alternative for air conditioning, similar pressures with synthetic lubricant requirements.",
    "pros": "Pressure and capacity similar to R-22, A1 classification.",
    "cons": "Significant temperature glide of about 5°C complicates servicing.",
    "true_replacement": "R-32 / R-454B",
    "chemical_formula": "Zeotropic blend",
    "alternatives": "R-32, R-454B"
  },
  "R-507A": {
    "chemical_name": "Azeotropic blend (R-125/143a)",
    "description": "Azeotropic alternative to R-404A with negligible temperature glide.",
    "pros": "Zero glide, stable low-temperature performance.",
    "cons": "Very high GWP.",
    "true_replacement": "R-448A / R-449A",
    "chemical_formula": "Azeotropic blend",
    "alternatives": "R-448A, R-449A"
  },
  "R-32": {
    "chemical_name": "Difluoromethane",
    "description": "Lower-GWP pure HFC widely used in modern split air conditioners.",
    "pros": "Lower GWP than R-410A, good heat transfer, smaller charge.",
    "cons": "Lower flammability (A2L), high discharge temperatures in extreme climates.",
    "true_replacement": "R-454B / R-290",
    "chemical_formula": "CH2F2",
    "alternatives": "R-454B, R-290"
  },
  "R-407A": {
    "chemical_name": "Zeotropic HFC blend",
    "description": "Retrofit alternative to R-502 and R-22 in supermarket refrigeration.",
    "pros": "Lower GWP than R-404A, good cooling performance.",
    "cons": "High temperature glide.",
    "true_replacement": "R-448A / R-449A",
    "chemical_formula": "Blend R-32/125/134a",
    "alternatives": "R-448A, R-449A"
  },
  "R-407F": {
    "chemical_name": "Performax LT blend",
    "description": "R-404A/R-507A retrofit alternative designed to reduce electricity use and emissions.",
    "pros": "Approximately half the GWP of R-404A, good cooling capacity.",
    "cons": "Higher compressor discharge temperature.",
    "true_replacement": "R-448A",
    "chemical_formula": "Blend R-32/125/134a",
    "alternatives": "R-448A"
  },
  "R-422D": {
    "chemical_name": "Isceon MO29 blend",
    "description": "R-22 alternative for chillers and air conditioning, designed for mineral oil compatibility.",
    "pros": "Designed for R-22 retrofits without lubricant changes in suitable systems.",
    "cons": "Slightly lower low-temperature cooling capacity.",
    "true_replacement": "R-427A",
    "chemical_formula": "Blend R-125/134a/600a",
    "alternatives": "R-427A"
  },
  "R-427A": {
    "chemical_name": "Forane 427A blend",
    "description": "R-22 alternative for air conditioning and low- and medium-temperature refrigeration.",
    "pros": "Good residual mineral oil return, balanced thermodynamics.",
    "cons": "Approximately 4.5°C glide.",
    "true_replacement": "R-448A",
    "chemical_formula": "Blend R-32/125/143a/134a",
    "alternatives": "R-448A"
  },
  "R-448A": {
    "chemical_name": "Solstice N40 blend",
    "description": "HFO/HFC blend used as an R-404A alternative in supermarket installations.",
    "pros": "Catalog reports 65% lower GWP than R-404A, high energy efficiency.",
    "cons": "Higher temperature glide and discharge temperature than R-404A.",
    "true_replacement": "R-744 / R-290",
    "chemical_formula": "Blend HFC/HFO",
    "alternatives": "R-744, R-290"
  },
  "R-449A": {
    "chemical_name": "Opteon XP40 blend",
    "description": "Commercial alternative to R-448A widely used in the cold chain.",
    "pros": "Non-flammable, stable thermodynamic behavior, reduced environmental impact.",
    "cons": "Expansion valve settings may require adjustment for glide.",
    "true_replacement": "R-744 / R-290",
    "chemical_formula": "Blend HFC/HFO",
    "alternatives": "R-744, R-454C"
  },
  "R-452A": {
    "chemical_name": "Opteon XP44 blend",
    "description": "R-404A alternative optimized for transport refrigeration and semi-hermetic compressors.",
    "pros": "Discharge temperature similar to R-404A.",
    "cons": "GWP of 2140 in catalog, higher than R-448A/R-449A.",
    "true_replacement": "R-454C",
    "chemical_formula": "Blend R-32/125/1234yf",
    "alternatives": "R-454C"
  },
  "R-417A": {
    "chemical_name": "Isceon MO59 blend",
    "description": "Early chlorine-free alternative for conventional commercial R-22 air conditioning.",
    "pros": "Designed for traditional mineral oils.",
    "cons": "Cooling capacity may decline under extreme conditions.",
    "true_replacement": "R-427A",
    "chemical_formula": "Blend R-125/134a/600",
    "alternatives": "R-427A"
  },
  "R-422A": {
    "chemical_name": "Isceon MO79 blend",
    "description": "R-502 and R-404A alternative for low-temperature commercial freezers.",
    "pros": "Good low-temperature oil return, non-flammable.",
    "cons": "High residual GWP.",
    "true_replacement": "R-448A",
    "chemical_formula": "Blend R-125/134a/600a",
    "alternatives": "R-448A"
  },
  "R-438A": {
    "chemical_name": "Freon MO99 blend",
    "description": "R-22 retrofit alternative for air conditioning using traditional oils.",
    "pros": "Similar pressures, non-flammable, lubricant compatibility.",
    "cons": "Marginally lower efficiency than R-22.",
    "true_replacement": "R-427A",
    "chemical_formula": "Blend R-32/125/134a/600/601a",
    "alternatives": "R-427A"
  },
  "R-453A": {
    "chemical_name": "RS-70 blend",
    "description": "Relatively lower-impact alternative for medium-sized chiller operating ranges.",
    "pros": "Zero ODP, lower GWP than R-438A.",
    "cons": "Limited distribution outside Europe.",
    "true_replacement": "R-427A",
    "chemical_formula": "Zeotropic blend HFC/HC",
    "alternatives": "R-427A"
  },
  "R-502": {
    "chemical_name": "Azeotropic blend (R-22/115)",
    "description": "Historical rapid-freezing compound phased out for ozone depletion.",
    "pros": "Stable, no glide, low discharge temperature.",
    "cons": "High ozone depletion and global warming impact.",
    "true_replacement": "R-404A / R-507A",
    "chemical_formula": "Azeotropic blend CFC/HCFC",
    "alternatives": "R-404A, R-507A"
  },
  "R-454B": {
    "chemical_name": "Opteon XL41 blend (R-32/1234yf)",
    "description": "Long-term R-410A alternative for large air conditioning systems and commercial chillers.",
    "pros": "Reduced GWP, improved energy efficiency.",
    "cons": "Lower flammability (A2L).",
    "true_replacement": "R-290",
    "chemical_formula": "Blend HFC/HFO A2L",
    "alternatives": "R-32"
  },
  "R-454C": {
    "chemical_name": "Opteon XL20 blend (R-32/1234yf)",
    "description": "Designed for lower-GWP commercial refrigeration applications.",
    "pros": "Very low carbon footprint.",
    "cons": "Lower flammability, moderate glide.",
    "true_replacement": "R-290",
    "chemical_formula": "Blend HFC/HFO A2L",
    "alternatives": "R-290"
  },
  "R-455A": {
    "chemical_name": "Solstice L40X blend",
    "description": "Blend containing a small proportion of CO2 with low GWP.",
    "pros": "Good low-temperature capacity, very low GWP.",
    "cons": "High temperature glide of approximately 12°C.",
    "true_replacement": "R-290 / R-744",
    "chemical_formula": "Blend R-32/1234yf/CO2",
    "alternatives": "R-290, R-744"
  },
  "R-458A": {
    "chemical_name": "Bluewater blend",
    "description": "Transitional blend for specialized maritime and mining uses.",
    "pros": "Non-flammable, chemically stable.",
    "cons": "Limited commercial distribution.",
    "true_replacement": "R-407C",
    "chemical_formula": "Zeotropic blend HFC",
    "alternatives": "R-407C"
  },
  "R-466A": {
    "chemical_name": "Solstice N41 blend",
    "description": "A1-class alternative designed for R-410A residential split applications.",
    "pros": "A1 classification, lower GWP.",
    "cons": "Chemical stability concerns associated with CF3I.",
    "true_replacement": "R-32 / R-454B",
    "chemical_formula": "Blend R-32/125/CF3I",
    "alternatives": "R-32, R-454B"
  },
  "R-407B": {
    "chemical_name": "HFC R-32/125/134a blend",
    "description": "Blend for medium- and low-temperature commercial systems.",
    "pros": "Non-flammable, used as an R-502 alternative.",
    "cons": "High carbon-equivalent footprint.",
    "true_replacement": "R-448A",
    "chemical_formula": "Zeotropic blend",
    "alternatives": "R-448A"
  },
  "R-717": {
    "chemical_name": "Anhydrous ammonia",
    "description": "Widely used industrial refrigerant in food processing.",
    "pros": "High thermodynamic efficiency, GWP=0 and ODP=0 in catalog.",
    "cons": "Toxic, incompatible with copper, flammable under some conditions.",
    "true_replacement": "None listed",
    "chemical_formula": "NH3",
    "alternatives": "R-744 in cascade (to reduce toxic charge)"
  },
  "R-744": {
    "chemical_name": "Carbon dioxide",
    "description": "Natural refrigerant used in transcritical supermarket systems and industrial cascades.",
    "pros": "High volumetric cooling capacity, non-flammable, low cost.",
    "cons": "Very high pressures, low critical temperature (31.1°C).",
    "true_replacement": "None listed",
    "chemical_formula": "CO2",
    "alternatives": "Ninguna (ya es el estandarte de sostenibilidad)"
  },
  "R-123": {
    "chemical_name": "Dichlorotrifluoroethane",
    "description": "Low-pressure refrigerant for large centrifugal chillers.",
    "pros": "Strong efficiency at low vapor pressures.",
    "cons": "B1 classification; phase-out due to chlorine content.",
    "true_replacement": "R-1233zd",
    "chemical_formula": "CHCl2CF3",
    "alternatives": "R-1233zd"
  },
  "R-124": {
    "chemical_name": "Chlorotetrafluoroethane",
    "description": "Used in industrial applications with high ambient temperatures.",
    "pros": "Low discharge pressures at high ambient temperatures.",
    "cons": "Chlorine content; subject to restrictions on new installations.",
    "true_replacement": "R-515B / R-1233zd",
    "chemical_formula": "CHClFCF3",
    "alternatives": "R-515B, R-1233zd"
  },
  "R-1233zd": {
    "chemical_name": "Trans-1-chloro-3,3,3-trifluoropropene",
    "description": "Low-GWP HFO/HCFO developed as an R-123 centrifugal chiller alternative.",
    "pros": "A1 classification, low GWP, good low-pressure energy performance.",
    "cons": "Boiling point near typical ambient temperatures.",
    "true_replacement": "None listed",
    "chemical_formula": "CF3CH=CHCl",
    "alternatives": "R-1224yd"
  },
  "R-1234ze": {
    "chemical_name": "Trans-1,3,3,3-tetrafluoropropene",
    "description": "HFO used in industrial screw chillers and heat pumps.",
    "pros": "Stable efficiency, low GWP, high-temperature capacity.",
    "cons": "Lower flammability under certain conditions.",
    "true_replacement": "R-515B",
    "chemical_formula": "CF3CH=CHF",
    "alternatives": "R-515B (no inflamable)"
  },
  "R-508B": {
    "chemical_name": "Suva 95 blend (R-23/116)",
    "description": "Used in ultra-low-temperature refrigeration, freeze drying and vaccine storage.",
    "pros": "Strong performance at -80°C, A1 classification.",
    "cons": "Very high GWP, subject to environmental controls.",
    "true_replacement": "R-170",
    "chemical_formula": "Azeotropic blend",
    "alternatives": "R-170 (Etano)"
  },
  "R-23": {
    "chemical_name": "Trifluoromethane",
    "description": "HFC byproduct used in cryogenic and scientific systems.",
    "pros": "Strong thermodynamic capacity at extreme cold.",
    "cons": "Very high GWP (14,800 in catalog).",
    "true_replacement": "R-508B / R-170",
    "chemical_formula": "CHF3",
    "alternatives": "R-508B, R-170, R-744"
  },
  "R-503": {
    "chemical_name": "Azeotropic blend (R-13/116)",
    "description": "Historical ultra-low-temperature compound phased out under the Montreal Protocol.",
    "pros": "Strong low-temperature thermodynamics.",
    "cons": "High ozone and atmospheric impacts.",
    "true_replacement": "R-508B",
    "chemical_formula": "Azeotropic blend CFC/PFC",
    "alternatives": "R-508B"
  },
  "R-718": {
    "chemical_name": "High-purity water",
    "description": "Natural refrigerant used in industrial absorption chillers driven by waste heat.",
    "pros": "Low environmental impact and low cost.",
    "cons": "Limited to above-freezing applications; requires deep vacuum.",
    "true_replacement": "None listed",
    "chemical_formula": "H2O",
    "alternatives": "Ninguna"
  },
  "R-729": {
    "chemical_name": "Dry air",
    "description": "Compressed and cooled atmospheric air used in gas cryogenic cycles and aerospace.",
    "pros": "Abundant, low direct environmental impact.",
    "cons": "Low COP for moderate commercial cooling.",
    "true_replacement": "None listed",
    "chemical_formula": "N2+O2+Ar",
    "alternatives": "Ninguna"
  },
  "R-1150": {
    "chemical_name": "Ethylene",
    "description": "Very-low-temperature natural hydrocarbon used in refineries and petrochemicals.",
    "pros": "Good heat transfer and low viscosity.",
    "cons": "Highly flammable, very low critical temperature (9.2°C).",
    "true_replacement": "R-170",
    "chemical_formula": "C2H4",
    "alternatives": "R-170, R-508B"
  },
  "R-1270": {
    "chemical_name": "Propylene",
    "description": "High-capacity hydrocarbon alternative in medium-scale industrial refrigeration.",
    "pros": "Higher volumetric capacity than R-290 propane.",
    "cons": "Flammable (A3).",
    "true_replacement": "R-290",
    "chemical_formula": "CH3CH=CH2",
    "alternatives": "R-290, R-454C"
  },
  "R-170": {
    "chemical_name": "Ethane",
    "description": "Natural cryogenic hydrocarbon used in liquefaction and petrochemical cascades.",
    "pros": "Good efficiency at -80°C, low environmental footprint.",
    "cons": "Highly flammable.",
    "true_replacement": "None listed",
    "chemical_formula": "CH3CH3",
    "alternatives": "R-508B"
  },
  "R-11": {
    "chemical_name": "Trichlorofluoromethane",
    "description": "Historical large-building chiller refrigerant phased out worldwide.",
    "pros": "Very low pressure, non-flammable.",
    "cons": "High ODP and GWP.",
    "true_replacement": "R-1233zd",
    "chemical_formula": "CCl3F",
    "alternatives": "R-1233zd"
  },
  "R-113": {
    "chemical_name": "Trichlorotrifluoroethane",
    "description": "Historically used as an industrial cleaning solvent and in closed thermal systems.",
    "pros": "Stable under extreme conditions.",
    "cons": "High stratospheric ozone depletion.",
    "true_replacement": "Inert fluorinated fluids",
    "chemical_formula": "C2Cl3F3",
    "alternatives": "Fluidos fluorados inertes"
  }
};
  const lang = new URLSearchParams(location.search).get("ui") === "en" ? "en" : "es";
  const dictionary = lang === "en" ? english : spanish;
  function t(value) {
    if (typeof value !== "string") return value;
    if (Object.hasOwn(dictionary, value)) return dictionary[value];
    if (lang === "en") {
      return value.replace(/^Mostrando (\d+) gases$/, "Showing $1 refrigerants")
        .replace(/^Curva de Saturated Pressure \(P-T\) de (.+)$/, "$1 saturation pressure (P-T) curve")
        .replace(/^Curva de saturación de (.+)$/, "$1 saturation curve")
        .replace(/^Activo: /, "Active: ").replace(/^RC: /, "CR: ")
        .replace(/^Cilindro de /, "Cylinder of ");
    }
    return value;
  }
  function localizeGas(gas) {
    return lang === "en" ? { ...gas, ...(catalogEnglish[gas.ashrae_name] || {}) } : gas;
  }
  function makeChart(context, config) {
    // Translate visible chart labels only / Traducir solo etiquetas visibles.
    if (config.data?.labels) config.data.labels = config.data.labels.map(t);
    for (const dataset of config.data?.datasets || []) {
      if (typeof dataset.label === "string") dataset.label = t(dataset.label);
    }
    for (const scale of Object.values(config.options?.scales || {})) {
      if (typeof scale.title?.text === "string") scale.title.text = t(scale.title.text);
    }
    return new window.Chart(context, config);
  }
  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (!parent || parent.closest("script,style,#uiLanguage")) return;
      const source = node.textContent, key = source.trim(), result = t(key);
      if (key && result !== key) node.textContent = source.replace(key, result);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.closest("script,style,#uiLanguage")) return;
    for (const attr of ["placeholder","title","aria-label","alt"]) {
      if (node.hasAttribute(attr)) {
        const value = node.getAttribute(attr), result = t(value);
        if (result !== value) node.setAttribute(attr, result);
      }
    }
    for (const child of node.childNodes) translateNode(child);
  }
  window.KrioI18n = { lang, t, localizeGas, makeChart };
  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.lang = lang;
    document.title = t(document.title);
    const selector = document.getElementById("uiLanguage");
    selector.value = lang;
    selector.addEventListener("change", () => {
      const url = new URL(location.href);
      url.searchParams.set("ui", selector.value);
      location.assign(url);
    });
    translateNode(document.body);
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "characterData" || record.type === "attributes") translateNode(record.target);
        else for (const node of record.addedNodes) translateNode(node);
      }
    });
    observer.observe(document.body, { childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:["placeholder","title","aria-label","alt"] });
  });
})();
