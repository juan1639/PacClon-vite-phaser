import { Scene } from 'phaser';
import { Textos } from '../components/Textos.js';
import { Settings } from './settings.js';

// Pantalla de configuración (se abre con el botón Settings del menú).
// Cada opción cambia de valor al pulsarla (ratón o dedo) o con el teclado:
// flechas arriba/abajo para elegir, izquierda/derecha o Enter para cambiar, Esc para volver.
// Los valores se guardan en localStorage desde los setters de Settings.
export class Config extends Scene
{
    static COLOR_NORMAL = '#ffa';
    static COLOR_ELEGIDA = '#5ff';

    static NOMBRES_DIFICULTAD = {
        normal: 'Normal',
        dificil: 'Hard'
    };

    static ORDEN_DIFICULTAD = ['normal', 'dificil'];

    constructor()
    {
        super('Config');
    }

    init()
    {
        // Opción marcada con el teclado (la última, 'Back', es volver al menú)
        this.elegida = 0;

        this.opciones = [
            {
                texto: () => ` Lives: ${Settings.getVidasIniciales()} `,
                cambiar: () => Settings.setVidasIniciales(Settings.getVidasIniciales() === 3 ? 4 : 3)
            },
            {
                texto: () => ` Difficulty: ${Config.NOMBRES_DIFICULTAD[Settings.getDificultad()]} `,
                cambiar: (sentido) => this.cambiar_dificultad(sentido)
            },
            {
                texto: () => ` Sound: ${Settings.isSilencio() ? 'Off' : 'On'} `,
                cambiar: () =>
                {
                    // Mismo ajuste que el botón del altavoz en Game
                    Settings.setSilencio(!Settings.isSilencio());
                    this.sound.mute = Settings.isSilencio();
                }
            },
            {
                texto: () => ` Touch controls: ${Settings.isCrucetaAlEmpezar() ? 'On' : 'Off'} `,
                cambiar: () => Settings.setCrucetaAlEmpezar(!Settings.isCrucetaAlEmpezar())
            },
            {
                texto: () => ' Back ',
                cambiar: () => this.volver()
            }
        ];
    }

    create()
    {
        const ancho = this.sys.game.config.width;
        const alto = this.sys.game.config.height;
        const centroX = Math.floor(ancho / 2);

        this.add.image(0, 0, 'fondo').setOrigin(0, 0);

        // Oscurece el fondo para que se lean bien las opciones
        this.add.rectangle(0, 0, ancho, alto, 0x000000, 0.45).setOrigin(0, 0);

        this.txt = new Textos(this, {
            x: centroX,
            y: Math.floor(alto / 20),
            txt: ' Settings ',
            size: 70, color: '#ffa', style: 'bold',
            stroke: '#ea1', sizeStroke: 16,
            shadowOsx: 2, shadowOsy: 2, shadowColor: '#111111',
            bool1: false, bool2: true, origin: [0.5, 0],
            elastic: false, dura: 0
        });

        this.txt.create();

        // Una línea por opción; 'Back' un poco más separada
        this.textosOpciones = this.opciones.map((opcion, index) =>
        {
            const ultima = index === this.opciones.length - 1;
            const y = 165 + index * 70 + (ultima ? 25 : 0);

            const texto = this.add.text(centroX, y, opcion.texto(), {
                fontSize: '38px',
                fill: Config.COLOR_NORMAL,
                fontFamily: 'verdana, arial, sans-serif',
                fontStyle: 'bold'
            }).setOrigin(0.5, 0.5).setInteractive({ useHandCursor: true });

            texto.setStroke('#ea1', 8);
            texto.setShadow(2, 2, '#111111', 2, false, true);

            texto.on('pointerover', () =>
            {
                this.elegida = index;
                this.marcar_elegida();
            });

            texto.on('pointerdown', () => this.cambiar_opcion(index, 1));

            return texto;
        });

        this.marcar_elegida();

        this.input.keyboard.on('keydown', this.tecla_pulsada, this);
        this.events.once('shutdown', () =>
        {
            this.input.keyboard.off('keydown', this.tecla_pulsada, this);
        });
    }

    tecla_pulsada(event)
    {
        const total = this.opciones.length;

        switch (event.key)
        {
            case 'ArrowUp':
                this.elegida = (this.elegida + total - 1) % total;
                this.marcar_elegida();
                break;

            case 'ArrowDown':
                this.elegida = (this.elegida + 1) % total;
                this.marcar_elegida();
                break;

            case 'ArrowLeft':
                // En 'Back' las flechas laterales no hacen nada (solo Enter)
                if (this.elegida < total - 1) this.cambiar_opcion(this.elegida, -1);
                break;

            case 'ArrowRight':
                if (this.elegida < total - 1) this.cambiar_opcion(this.elegida, 1);
                break;

            case 'Enter':
            case ' ':
                this.cambiar_opcion(this.elegida, 1);
                break;

            case 'Escape':
                this.volver();
                break;
        }
    }

    // sentido: 1 = siguiente valor, -1 = anterior (solo importa en la dificultad)
    cambiar_opcion(index, sentido)
    {
        const opcion = this.opciones[index];

        opcion.cambiar(sentido);

        // 'Back' vuelve al menú: no hay texto que actualizar
        if (index === this.opciones.length - 1) return;

        this.textosOpciones[index].setText(opcion.texto());

        // Pequeño "salto" para que se note el cambio
        this.tweens.add({
            targets: this.textosOpciones[index],
            scale: { from: 1.15, to: 1 },
            duration: 150
        });
    }

    cambiar_dificultad(sentido)
    {
        const orden = Config.ORDEN_DIFICULTAD;
        const actual = orden.indexOf(Settings.getDificultad());
        const siguiente = (actual + sentido + orden.length) % orden.length;

        Settings.setDificultad(orden[siguiente]);
    }

    marcar_elegida()
    {
        this.textosOpciones.forEach((texto, index) =>
        {
            texto.setColor(index === this.elegida ? Config.COLOR_ELEGIDA : Config.COLOR_NORMAL);
        });
    }

    volver()
    {
        this.scene.start('MainMenu', { desdeConfig: true });
    }
}
