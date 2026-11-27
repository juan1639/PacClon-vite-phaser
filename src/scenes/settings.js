// Récord guardado en el navegador. La clave lleva el nombre del juego porque
// en itch.io todos los juegos comparten el mismo dominio (y localStorage).
const CLAVE_RECORD = 'pacclon-vite-phaser.record';
const RECORD_INICIAL = 12000;

function leer_record()
{
    try
    {
        const guardado = parseInt(localStorage.getItem(CLAVE_RECORD), 10);
        if (Number.isFinite(guardado)) return Math.max(guardado, RECORD_INICIAL);
    } catch (e)
    {
        // localStorage puede no estar disponible (modo privado, iframe bloqueado...)
    }

    return RECORD_INICIAL;
}

// Silencio (botón de altavoz), también guardado en el navegador
const CLAVE_SILENCIO = 'pacclon-vite-phaser.silencio';

function leer_silencio()
{
    try
    {
        return localStorage.getItem(CLAVE_SILENCIO) === '1';
    } catch (e)
    {
        return false;
    }
}

// Opciones de la pantalla de configuración (escena Config), guardadas en el navegador.
// Si el valor guardado no es uno de los válidos, se usa el valor por defecto.
const CLAVE_VIDAS_INICIALES = 'pacclon-vite-phaser.vidasIniciales';
const CLAVE_DIFICULTAD = 'pacclon-vite-phaser.dificultad';
const CLAVE_CRUCETA_AL_EMPEZAR = 'pacclon-vite-phaser.crucetaAlEmpezar';

function leer_opcion(clave, validos, porDefecto)
{
    try
    {
        const guardado = localStorage.getItem(clave);
        if (validos.includes(guardado)) return guardado;
    } catch (e) {}

    return porDefecto;
}

function guardar_opcion(clave, valor)
{
    try
    {
        localStorage.setItem(clave, String(valor));
    } catch (e) {}
}

export class Settings
{
    static screen = {
        width: 800,
        height: 550,
        escBoundsX: 1.45,
        escBoundsY: 1.6
    };

    static tileXY = {
        x: 64,
        y: 64
    };

    static puntos = 0;
    static nivel = 1;
    static hi = leer_record();
    static vidas = 3;
    static gameOver = false;

    // Una vida extra por partida (se reinicia en MainMenu.init, no en cada nivel)
    static vidaExtra = {
        puntos: 10000,
        conseguida: false
    };

    static txtScore = ' Score: ';

    static pausa = {
        inicial: 4300,
        pacmanDies: 3100,
        comeFantasma: false,
        comeFantasmaDuracion: 500,
        nivelSuperado: false,
        nivelSuperadoDuracion: 3000
    };

    static pacman = {
        iniX: 9,
        iniY: 4
    };

    static pacmanPregame = {
        iniX: -4,
        iniY: 2
    };

    static fantasmasIniXY = {
        azul: [4, 8],
        rojo: [8, 8],
        verde: [12, 8],
        pink: [16, 8],
    };

    static fantasmasScary = {
        activo: false,
        duracion: 9000,
        intermitente: false
    };

    static fantasmasBonusInc = {
        puntos: [200, 400, 800, 1600],
        color: ['#f91', '#f61', '#f41', '#f21'],
        contador: 0,
        duracion: 3200
    };

    static cerezasIniXY = [9, 8];

    static bonusCerezas = [
        300, 300, 500, 800, 1000, 2000, 3000, 5000, 5000, 5000, 5000, 5000, 5000, 5000, 5000
    ];

    static botonesYcruceta = false;

    // Sonido silenciado (se guarda en localStorage; no se reinicia por partida)
    static silencio = leer_silencio();

    // Cheat (J-O-N en la pantalla de título): los fantasmas no matan
    static invulnerable = false;

    // Preferencias de la escena Config (se guardan en localStorage; no se reinician por partida).
    // Se aplican al empezar partida en MainMenu.init() y, la dificultad, en Fantasma.
    static vidasIniciales = parseInt(leer_opcion(CLAVE_VIDAS_INICIALES, ['3', '4'], '3'), 10);
    static dificultad = leer_opcion(CLAVE_DIFICULTAD, ['normal', 'dificil'], 'normal');
    static crucetaAlEmpezar = leer_opcion(CLAVE_CRUCETA_AL_EMPEZAR, ['0', '1'], '0') === '1';

    static coorCruceta = {
        xx: 60,
        yy: 1400,
        sizeX: 2.5,
        sizeY: 2.1
    };

    static cameraControles = {
        x: 0,
        y: 300,
        ancho: 800,
        alto: 290,
        scrollX: 0,
        scrollY: 1250
    };

    static cameraScores = {
        x: 0,
        y: 0,
        ancho: 800,
        alto: 34,
        scrollX: 0,
        scrollY: -90
    };

    static depth = {
        fondo: 0,
        puntitos: 10,
        pared: 20,
        item: 30,
        jugador: 40,
        fantasmas: 50,
        textos: 60
    };

    // ------- Getters ---------
    static getPuntos()
    {
        return Settings.puntos;
    }

    static getNivel()
    {
        return Settings.nivel;
    }

    static getRecord()
    {
        return Settings.hi;
    }

    static getVidas()
    {
        return Settings.vidas;
    }

    static getTxtScore()
    {
        return Settings.txtScore;
    }

    static isInvulnerable()
    {
        return Settings.invulnerable;
    }

    static isFantasmasScary()
    {
        return Settings.fantasmasScary.activo;
    }

    static isFantasmasIntermitente()
    {
        return Settings.fantasmasScary.intermitente;
    }

    static getFantasmasScaryDuracion()
    {
        return Settings.fantasmasScary.duracion;
    }

    static getFantasmasBonusInc()
    {
        return Settings.fantasmasBonusInc;
    }

    static isGameOver()
    {
        return Settings.gameOver;
    }

    static getPuntosVidaExtra()
    {
        return Settings.vidaExtra.puntos;
    }

    static isVidaExtraConseguida()
    {
        return Settings.vidaExtra.conseguida;
    }

    static isSilencio()
    {
        return Settings.silencio;
    }

    static isBotonesYcruceta()
    {
        return Settings.botonesYcruceta;
    }

    static getVidasIniciales()
    {
        return Settings.vidasIniciales;
    }

    static getDificultad()
    {
        return Settings.dificultad;
    }

    static isCrucetaAlEmpezar()
    {
        return Settings.crucetaAlEmpezar;
    }

    static getCerezasIniXY()
    {
        return Settings.cerezasIniXY;
    }

    static getBonusCerezas()
    {
        return Settings.bonusCerezas;
    }

    static getCoorCruceta()
    {
        return Settings.coorCruceta;
    }

    static getScreen()
    {
        return Settings.screen;
    }

    static getDepth()
    {
        return Settings.depth;
    }

    static getCameraControles()
    {
        return Settings.cameraControles;
    }

    static getCameraScores()
    {
        return Settings.cameraScores;
    }

    // ------- Setters ---------
    static setPuntos(ptos)
    {
        Settings.puntos = ptos;
    }

    static setNivel(level)
    {
        Settings.nivel = level;
    }

    static setRecord(hiScore)
    {
        Settings.hi = hiScore;

        // Si no se puede guardar, el récord sigue valiendo hasta recargar la página
        try
        {
            localStorage.setItem(CLAVE_RECORD, String(hiScore));
        } catch (e) {}
    }

    static setVidas(lifes)
    {
        Settings.vidas = lifes;
    }
    
    static setFantasmasScary(bool)
    {
        Settings.fantasmasScary.activo = bool;
    }

    static setFantasmasIntermitente(bool)
    {
        Settings.fantasmasScary.intermitente = bool;
    }

    static setFantasmasBonusInc(valor)
    {
        Settings.fantasmasBonusInc.contador = valor;
    }

    static setGameOver(bool)
    {
        Settings.gameOver = bool;
    }

    static setVidaExtraConseguida(bool)
    {
        Settings.vidaExtra.conseguida = bool;
    }

    static setSilencio(bool)
    {
        Settings.silencio = bool;

        try
        {
            localStorage.setItem(CLAVE_SILENCIO, bool ? '1' : '0');
        } catch (e) {}
    }

    static setBotonesYcruceta(bool)
    {
        Settings.botonesYcruceta = bool;
    }

    static setInvulnerable(bool)
    {
        Settings.invulnerable = bool;
    }

    static setVidasIniciales(vidas)
    {
        Settings.vidasIniciales = vidas;
        guardar_opcion(CLAVE_VIDAS_INICIALES, vidas);
    }

    // 'normal' | 'dificil'
    static setDificultad(dificultad)
    {
        Settings.dificultad = dificultad;
        guardar_opcion(CLAVE_DIFICULTAD, dificultad);
    }

    static setCrucetaAlEmpezar(bool)
    {
        Settings.crucetaAlEmpezar = bool;
        guardar_opcion(CLAVE_CRUCETA_AL_EMPEZAR, bool ? '1' : '0');
    }
}
