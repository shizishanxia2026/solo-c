let game = null;
let gameManager = null;

class GameManager {
    constructor() {
        this.gameData = {
            player1Health: 100,
            player2Health: 100,
            player1Score: 0,
            tntCount: 5,
            currentLevel: 1,
            maxLevel: 5,
            gameTime: 0
        };
        
        this.isGameRunning = false;
    }
    
    startGame() {
        this.resetGameData();
        this.isGameRunning = true;
        
        if (game) {
            game.scene.start('GameScene');
        } else {
            this.initGame();
        }
    }
    
    resetGameData() {
        this.gameData = {
            player1Health: 100,
            player2Health: 100,
            player1Score: 0,
            tntCount: 5,
            currentLevel: 1,
            maxLevel: 5,
            gameTime: 0
        };
        this.updateVueUI();
    }
    
    updateVueUI() {
        if (window.vueApp) {
            window.vueApp.updateUI(this.gameData);
        }
    }
    
    setPlayer1Health(health) {
        this.gameData.player1Health = Math.max(0, Math.min(100, health));
        this.updateVueUI();
        
        if (this.gameData.player1Health <= 0 || this.gameData.player2Health <= 0) {
            this.gameOver();
        }
    }
    
    setPlayer2Health(health) {
        this.gameData.player2Health = Math.max(0, Math.min(100, health));
        this.updateVueUI();
        
        if (this.gameData.player1Health <= 0 || this.gameData.player2Health <= 0) {
            this.gameOver();
        }
    }
    
    addScore(amount) {
        this.gameData.player1Score += amount;
        this.updateVueUI();
    }
    
    setTNTCount(count) {
        this.gameData.tntCount = Math.max(0, count);
        this.updateVueUI();
    }
    
    nextLevel() {
        if (this.gameData.currentLevel < this.gameData.maxLevel) {
            this.gameData.currentLevel++;
            this.gameData.tntCount += 3;
            this.updateVueUI();
            
            if (window.vueApp) {
                window.vueApp.showLevelTransition(this.gameData.currentLevel);
            }
            
            setTimeout(() => {
                if (game) {
                    game.scene.start('GameScene');
                }
            }, 2000);
        } else {
            this.victory();
        }
    }
    
    gameOver() {
        this.isGameRunning = false;
        if (window.vueApp) {
            window.vueApp.showGameOver(this.gameData.player1Score);
        }
        if (game) {
            game.scene.start('GameOverScene');
        }
    }
    
    victory() {
        this.isGameRunning = false;
        if (window.vueApp) {
            window.vueApp.showVictory(this.gameData.player1Score, this.gameData.gameTime);
        }
        if (game) {
            game.scene.start('VictoryScene');
        }
    }
    
    initGame() {
        const gameConfig = {
            width: 960,
            height: 640,
            backgroundColor: '#1a1a2e',
            parent: 'game-over',
            physics: {
                default: 'arcade',
                arcade: {
                    gravity: { y: 300 },
                    debug: false
                }
            },
            scene: [BootScene, MenuScene, GameScene, GameOverScene, VictoryScene]
        };
        game = new Phaser.Game(gameConfig);
    }
    
    destroy() {
        if (game) {
            game.destroy(true);
            game = null;
        }
    }
}

window.gameManager = new GameManager();

class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }
    
    preload() {
    }
    
    createTextures() {
        this.textures.addBase64('enderman', this.generateEndermanTexture());
        this.textures.addBase64('player', this.generatePlayerTexture());
        this.textures.addBase64('cake', this.generateCakeTexture());
        this.textures.addBase64('tnt', this.generateTNTTexture());
        this.textures.addBase64('ghost', this.generateGhostTexture());
        this.textures.addBase64('explosion', this.generateExplosionTexture());
        this.textures.addBase64('ground', this.generateGroundTexture());
    }
    
    generateEndermanTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 48;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(12, 0, 24, 24);
        
        ctx.fillStyle = '#00ff88';
        ctx.fillRect(15, 8, 6, 6);
        ctx.fillRect(27, 8, 6, 6);
        
        ctx.fillStyle = '#2a2a2a';
        ctx.fillRect(15, 24, 18, 28);
        
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(2, 24, 12, 8);
        ctx.fillRect(34, 24, 12, 8);
        ctx.fillRect(0, 32, 16, 4);
        ctx.fillRect(32, 32, 16, 4);
        
        ctx.fillStyle = '#2a2a2a';
        ctx.fillRect(15, 52, 8, 12);
        ctx.fillRect(25, 52, 8, 12);
        
        return canvas.toDataURL();
    }
    
    generatePlayerTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 48;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = '#ffdbac';
        ctx.fillRect(14, 0, 20, 20);
        
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(12, 0, 24, 8);
        ctx.fillRect(10, 4, 6, 8);
        ctx.fillRect(32, 4, 6, 8);
        
        ctx.fillStyle = '#000';
        ctx.fillRect(18, 8, 4, 4);
        ctx.fillRect(26, 8, 4, 4);
        
        ctx.fillStyle = '#ff6b35';
        ctx.fillRect(14, 20, 20, 24);
        
        ctx.fillStyle = '#ffdbac';
        ctx.fillRect(6, 22, 8, 18);
        ctx.fillRect(34, 22, 8, 18);
        
        ctx.fillStyle = '#4a90d9';
        ctx.fillRect(14, 44, 8, 20);
        ctx.fillRect(26, 44, 8, 20);
        
        return canvas.toDataURL();
    }
    
    generateCakeTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 40;
        canvas.height = 40;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = '#f5deb3';
        ctx.fillRect(4, 8, 32, 28);
        
        ctx.fillStyle = '#ff69b4';
        ctx.fillRect(4, 8, 32, 6);
        
        ctx.fillStyle = '#ff1493';
        ctx.fillRect(4, 18, 32, 4);
        ctx.fillRect(4, 28, 32, 4);
        
        ctx.fillStyle = '#fff';
        ctx.fillRect(10, 4, 3, 6);
        ctx.fillRect(18, 4, 3, 6);
        ctx.fillRect(26, 4, 3, 6);
        
        ctx.fillStyle = '#ff6347';
        ctx.beginPath();
        ctx.arc(11, 3, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(19, 3, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(27, 3, 3, 0, Math.PI * 2);
        ctx.fill();
        
        return canvas.toDataURL();
    }
    
    generateTNTTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 36;
        canvas.height = 36;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = '#c0392b';
        ctx.fillRect(4, 8, 28, 24);
        
        ctx.fillStyle = '#e74c3c';
        ctx.fillRect(4, 8, 28, 4);
        ctx.fillRect(4, 28, 28, 4);
        
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('TNT', 18, 24);
        
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(16, 0, 4, 10);
        
        ctx.fillStyle = '#ffa500';
        ctx.beginPath();
        ctx.arc(18, 0, 4, 0, Math.PI * 2);
        ctx.fill();
        
        return canvas.toDataURL();
    }
    
    generateGhostTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 40;
        canvas.height = 48;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = 'rgba(200, 200, 255, 0.7)';
        ctx.beginPath();
        ctx.ellipse(20, 18, 16, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillRect(4, 18, 32, 24);
        
        ctx.beginPath();
        ctx.moveTo(4, 42);
        ctx.lineTo(8, 48);
        ctx.lineTo(12, 42);
        ctx.lineTo(16, 48);
        ctx.lineTo(20, 42);
        ctx.lineTo(24, 48);
        ctx.lineTo(28, 42);
        ctx.lineTo(32, 48);
        ctx.lineTo(36, 42);
        ctx.closePath();
        ctx.fill();
        
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.ellipse(13, 16, 4, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(27, 16, 4, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#ff0000';
        ctx.beginPath();
        ctx.arc(13, 16, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(27, 16, 2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.ellipse(20, 26, 5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        
        return canvas.toDataURL();
    }
    
    generateExplosionTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, '#fff');
        gradient.addColorStop(0.2, '#ffff00');
        gradient.addColorStop(0.5, '#ff8c00');
        gradient.addColorStop(0.8, '#ff4500');
        gradient.addColorStop(1, 'rgba(255, 69, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(32, 32, 32, 0, Math.PI * 2);
        ctx.fill();
        
        return canvas.toDataURL();
    }
    
    generateGroundTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = '#228B22';
        ctx.fillRect(0, 0, 64, 16);
        
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(0, 16, 64, 48);
        
        ctx.fillStyle = '#654321';
        for (let i = 0; i < 8; i++) {
            const x = Math.random() * 60;
            const y = 20 + Math.random() * 40;
            ctx.fillRect(x, y, 3, 3);
        }
        
        return canvas.toDataURL();
    }
    
    create() {
        this.createTextures();
        this.scene.start('MenuScene');
    }
}

class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }
    
    create() {
        this.add.text(100, 100, '游戏菜单 - 点击按钮开始游戏', {
            font: '24px Arial',
            fill: '#fff'
        });
    }
}

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        
        this.player1 = null;
        this.player2 = null;
        this.cakes = null;
        this.tnts = null;
        this.ghosts = null;
        this.explosions = null;
        this.platforms = null;
        
        this.cursors1 = null;
        this.cursors2 = null;
        this.throwKey = null;
        
        this.canThrow = true;
        this.throwCooldown = 500;
        
        this.ghostSpawnTimer = null;
        this.cakeSpawnTimer = null;
        this.tntPickupTimer = null;
        
        this.levelConfig = null;
        
        this.keys = {};
    }
    
    init() {
        this.levelConfig = this.getLevelConfig(window.gameManager.gameData.currentLevel);
    }
    
    getLevelConfig(level) {
        const configs = {
            1: {
                ghostSpawnRate: 4000,
                cakeSpawnRate: 3000,
                ghostSpeed: 50,
                ghostCount: 3,
                cakeTarget: 10,
                tntSpawnRate: 8000
            },
            2: {
                ghostSpawnRate: 3500,
                cakeSpawnRate: 2500,
                ghostSpeed: 60,
                ghostCount: 5,
                cakeTarget: 15,
                tntSpawnRate: 7000
            },
            3: {
                ghostSpawnRate: 3000,
                cakeSpawnRate: 2000,
                ghostSpeed: 70,
                ghostCount: 7,
                cakeTarget: 20,
                tntSpawnRate: 6000
            },
            4: {
                ghostSpawnRate: 2500,
                cakeSpawnRate: 1800,
                ghostSpeed: 80,
                ghostCount: 9,
                cakeTarget: 25,
                tntSpawnRate: 5500
            },
            5: {
                ghostSpawnRate: 2000,
                cakeSpawnRate: 1500,
                ghostSpeed: 90,
                ghostCount: 12,
                cakeTarget: 30,
                tntSpawnRate: 5000
            }
        };
        
        return configs[level] || configs[1];
    }
    
    create() {
        this.createBackground();
        this.createPlatforms();
        this.createPlayers();
        this.createGameObjects();
        this.createInput();
        this.createCollisions();
        this.createSpawnTimers();
        this.createUI();
    }
    
    createBackground() {
        const skyGradient = this.add.graphics();
        skyGradient.fillGradientStyle(0x1a1a2e, 0x16213e, 0x0f3460, 0x0a1929, 1);
        skyGradient.fillRect(0, 0, this.scale.width, this.scale.height);
        
        for (let i = 0; i < 50; i++) {
            const x = Math.random() * this.scale.width;
            const y = Math.random() * (this.scale.height - 100);
            const size = Math.random() * 2 + 1;
            
            this.add.circle(x, y, size, 0xffffff, Math.random() * 0.5 + 0.3);
        }
        
        const ground = this.add.tileSprite(
            this.scale.width / 2,
            this.scale.height - 32,
            this.scale.width,
            64,
            'ground'
        );
        ground.setOrigin(0.5, 0.5);
    }
    
    createPlatforms() {
        this.platforms = this.physics.add.staticGroup();
        
        this.platforms.create(this.scale.width / 2, this.scale.height - 32, 'ground')
            .setScale(15, 1)
            .refreshBody();
        
        const platformPositions = [
            { x: 150, y: 480 },
            { x: 480, y: 400 },
            { x: 810, y: 480 },
            { x: 200, y: 300 },
            { x: 760, y: 300 },
            { x: 480, y: 200 }
        ];
        
        platformPositions.forEach(pos => {
            const platform = this.add.rectangle(pos.x, pos.y, 120, 20, 0x4a7c59);
            platform.setStrokeStyle(2, 0x2d5a3d);
            this.platforms.add(platform);
        });
    }
    
    createPlayers() {
        this.player1 = this.physics.add.sprite(200, 500, 'enderman');
        this.player1.setCollideWorldBounds(true);
        this.player1.setBounce(0.2);
        this.player1.setScale(0.8);
        this.player1.setData('isPlayer1', true);
        this.player1.setData('facing', 'right');
        
        this.player2 = this.physics.add.sprite(760, 500, 'player');
        this.player2.setCollideWorldBounds(true);
        this.player2.setBounce(0.2);
        this.player2.setScale(0.8);
        this.player2.setData('isPlayer1', false);
        this.player2.setData('facing', 'left');
    }
    
    createGameObjects() {
        this.cakes = this.physics.add.group({
            allowGravity: false,
            immovable: false
        });
        
        this.tnts = this.physics.add.group({
            allowGravity: true,
            immovable: false
        });
        
        this.ghosts = this.physics.add.group({
            allowGravity: false,
            immovable: false
        });
        
        this.explosions = this.add.group();
        
        this.tntPickups = this.physics.add.group({
            allowGravity: true,
            immovable: false
        });
    }
    
    createInput() {
        this.cursors1 = this.input.keyboard.createCursorKeys();
        
        this.keys.W = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.keys.A = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keys.S = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.keys.D = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.keys.I = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.I);
        this.keys.J = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.J);
        this.keys.K = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.K);
        this.keys.L = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.L);
        
        this.throwKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    }
    
    createCollisions() {
        this.physics.add.collider(this.player1, this.platforms);
        this.physics.add.collider(this.player2, this.platforms);
        this.physics.add.collider(this.ghosts, this.platforms);
        this.physics.add.collider(this.tnts, this.platforms, this.tntHitPlatform, null, this);
        this.physics.add.collider(this.tntPickups, this.platforms);
        
        this.physics.add.overlap(this.player1, this.cakes, this.collectCake, null, this);
        this.physics.add.overlap(this.player2, this.tntPickups, this.collectTNT, null, this);
        this.physics.add.overlap(this.ghosts, this.player1, this.ghostHitPlayer, null, this);
        this.physics.add.overlap(this.ghosts, this.player2, this.ghostHitPlayer, null, this);
        this.physics.add.overlap(this.tnts, this.ghosts, this.tntHitGhost, null, this);
    }
    
    createSpawnTimers() {
        this.spawnCake();
        this.cakeSpawnTimer = this.time.addEvent({
            delay: this.levelConfig.cakeSpawnRate,
            callback: this.spawnCake,
            callbackScope: this,
            loop: true
        });
        
        this.ghostSpawnTimer = this.time.addEvent({
            delay: this.levelConfig.ghostSpawnRate,
            callback: this.spawnGhost,
            callbackScope: this,
            loop: true
        });
        
        this.tntPickupTimer = this.time.addEvent({
            delay: this.levelConfig.tntSpawnRate,
            callback: this.spawnTNTPickup,
            callbackScope: this,
            loop: true
        });
    }
    
    createUI() {
        this.levelText = this.add.text(
            this.scale.width / 2,
            50,
            `关卡 ${window.gameManager.gameData.currentLevel} - 目标: ${this.levelConfig.cakeTarget} 个蛋糕`,
            {
                font: '18px Arial',
                fill: '#ffd93d',
                align: 'center'
            }
        );
        this.levelText.setOrigin(0.5);
    }
    
    spawnCake() {
        if (this.cakes.getChildren().length >= 8) return;
        
        const x = Phaser.Math.Between(50, this.scale.width - 50);
        const y = Phaser.Math.Between(100, this.scale.height - 150);
        
        const cake = this.cakes.create(x, y, 'cake');
        cake.setScale(0.7);
        cake.setData('points', 10);
        
        cake.setVelocity(Phaser.Math.Between(-30, 30), Phaser.Math.Between(-20, 20));
        cake.setCollideWorldBounds(true);
        cake.setBounce(1, 1);
    }
    
    spawnGhost() {
        if (this.ghosts.getChildren().length >= this.levelConfig.ghostCount) return;
        
        const side = Math.random() < 0.5 ? 'left' : 'right';
        const x = side === 'left' ? -30 : this.scale.width + 30;
        const y = Phaser.Math.Between(100, this.scale.height - 150);
        
        const ghost = this.ghosts.create(x, y, 'ghost');
        ghost.setScale(0.8);
        ghost.setData('damage', 10);
        ghost.setData('points', 25);
        
        ghost.setVelocity(
            side === 'left' ? this.levelConfig.ghostSpeed : -this.levelConfig.ghostSpeed,
            Phaser.Math.Between(-20, 20)
        );
        
        this.tweens.add({
            targets: ghost,
            y: ghost.y - 10,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
    
    spawnTNTPickup() {
        if (this.tntPickups.getChildren().length >= 3) return;
        
        const x = Phaser.Math.Between(100, this.scale.width - 100);
        const y = 100;
        
        const tntPickup = this.tntPickups.create(x, y, 'tnt');
        tntPickup.setScale(0.6);
        tntPickup.setCollideWorldBounds(true);
        tntPickup.setBounce(0.3);
    }
    
    collectCake(player, cake) {
        cake.disableBody(true, true);
        
        window.gameManager.addScore(cake.getData('points'));
        
        this.createCollectEffect(cake.x, cake.y, '#ff69b4');
        
        if (window.gameManager.gameData.player1Score >= 
            this.levelConfig.cakeTarget * 10 * (window.gameManager.gameData.currentLevel)) {
            window.gameManager.nextLevel();
        }
    }
    
    collectTNT(player, tntPickup) {
        tntPickup.disableBody(true, true);
        
        window.gameManager.setTNTCount(window.gameManager.gameData.tntCount + 2);
        
        this.createCollectEffect(tntPickup.x, tntPickup.y, '#ff4500');
    }
    
    ghostHitPlayer(player, ghost) {
        const isPlayer1 = player.getData('isPlayer1');
        
        if (isPlayer1) {
            const newHealth = window.gameManager.gameData.player1Health - ghost.getData('damage');
            window.gameManager.setPlayer1Health(newHealth);
        } else {
            const newHealth = window.gameManager.gameData.player2Health - ghost.getData('damage');
            window.gameManager.setPlayer2Health(newHealth);
        }
        
        ghost.disableBody(true, true);
        
        this.createDamageEffect(player.x, player.y);
        
        player.setTint(0xff0000);
        this.time.delayedCall(200, () => {
            player.clearTint();
        });
    }
    
    tntHitGhost(tnt, ghost) {
        this.createExplosion(tnt.x, tnt.y);
        
        ghost.disableBody(true, true);
        tnt.disableBody(true, true);
        
        window.gameManager.addScore(ghost.getData('points'));
        
        this.ghosts.getChildren().forEach(g => {
            const distance = Phaser.Math.Distance.Between(tnt.x, tnt.y, g.x, g.y);
            if (distance < 100) {
                g.disableBody(true, true);
                window.gameManager.addScore(g.getData('points'));
            }
        });
    }
    
    tntHitPlatform(tnt, platform) {
        this.createExplosion(tnt.x, tnt.y);
        tnt.disableBody(true, true);
        
        this.ghosts.getChildren().forEach(g => {
            const distance = Phaser.Math.Distance.Between(tnt.x, tnt.y, g.x, g.y);
            if (distance < 100) {
                g.disableBody(true, true);
                window.gameManager.addScore(g.getData('points'));
            }
        });
    }
    
    throwTNT() {
        if (!this.canThrow || window.gameManager.gameData.tntCount <= 0) return;
        
        this.canThrow = false;
        window.gameManager.setTNTCount(window.gameManager.gameData.tntCount - 1);
        
        const facing = this.player2.getData('facing');
        const direction = facing === 'right' ? 1 : -1;
        
        const tnt = this.tnts.create(
            this.player2.x + (direction * 30),
            this.player2.y - 10,
            'tnt'
        );
        tnt.setScale(0.7);
        tnt.setCollideWorldBounds(true);
        tnt.setBounce(0.5);
        tnt.setVelocity(direction * 400, -250);
        tnt.setAngularVelocity(300);
        
        this.time.delayedCall(1500, () => {
            if (tnt.active) {
                this.createExplosion(tnt.x, tnt.y);
                tnt.disableBody(true, true);
                
                this.ghosts.getChildren().forEach(g => {
                    const distance = Phaser.Math.Distance.Between(tnt.x, tnt.y, g.x, g.y);
                    if (distance < 100) {
                        g.disableBody(true, true);
                        window.gameManager.addScore(g.getData('points'));
                    }
                });
            }
        });
        
        this.time.delayedCall(this.throwCooldown, () => {
            this.canThrow = true;
        });
    }
    
    createExplosion(x, y) {
        const explosion = this.add.sprite(x, y, 'explosion');
        explosion.setScale(0);
        explosion.setAlpha(1);
        
        this.tweens.add({
            targets: explosion,
            scale: 2,
            alpha: 0,
            duration: 500,
            onComplete: () => {
                explosion.destroy();
            }
        });
        
        this.cameras.main.shake(100, 0.02);
    }
    
    createCollectEffect(x, y, color) {
        for (let i = 0; i < 8; i++) {
            const particle = this.add.circle(x, y, 4, color);
            
            this.tweens.add({
                targets: particle,
                x: x + Phaser.Math.Between(-50, 50),
                y: y + Phaser.Math.Between(-50, 50),
                alpha: 0,
                scale: 0,
                duration: 500,
                onComplete: () => {
                    particle.destroy();
                }
            });
        }
    }
    
    createDamageEffect(x, y) {
        const damageText = this.add.text(x, y - 30, '-10', {
            font: 'bold 24px Arial',
            fill: '#ff0000'
        });
        damageText.setOrigin(0.5);
        
        this.tweens.add({
            targets: damageText,
            y: y - 60,
            alpha: 0,
            duration: 1000,
            onComplete: () => {
                damageText.destroy();
            }
        });
    }
    
    update() {
        this.updatePlayer1();
        this.updatePlayer2();
        this.updateGhosts();
        
        if (Phaser.Input.Keyboard.JustDown(this.throwKey)) {
            this.throwTNT();
        }
    }
    
    updatePlayer1() {
        const speed = 200;
        const jumpSpeed = -400;
        
        let velocityX = 0;
        
        if (this.cursors1.left.isDown || this.keys.A.isDown) {
            velocityX = -speed;
            this.player1.setData('facing', 'left');
            this.player1.setFlipX(true);
        } else if (this.cursors1.right.isDown || this.keys.D.isDown) {
            velocityX = speed;
            this.player1.setData('facing', 'right');
            this.player1.setFlipX(false);
        }
        
        if ((this.cursors1.up.isDown || this.keys.W.isDown) && this.player1.body.touching.down) {
            this.player1.setVelocityY(jumpSpeed);
        }
        
        this.player1.setVelocityX(velocityX);
    }
    
    updatePlayer2() {
        const speed = 180;
        const jumpSpeed = -400;
        
        let velocityX = 0;
        
        if (this.keys.J.isDown) {
            velocityX = -speed;
            this.player2.setData('facing', 'left');
            this.player2.setFlipX(true);
        } else if (this.keys.L.isDown) {
            velocityX = speed;
            this.player2.setData('facing', 'right');
            this.player2.setFlipX(false);
        }
        
        if (this.keys.I.isDown && this.player2.body.touching.down) {
            this.player2.setVelocityY(jumpSpeed);
        }
        
        this.player2.setVelocityX(velocityX);
    }
    
    updateGhosts() {
        this.ghosts.getChildren().forEach(ghost => {
            const targetPlayer = Phaser.Math.Distance.Between(
                ghost.x, ghost.y, this.player1.x, this.player1.y
            ) < Phaser.Math.Distance.Between(
                ghost.x, ghost.y, this.player2.x, this.player2.y
            ) ? this.player1 : this.player2;
            
            ghost.setRotation(0);
            
            if (ghost.x < targetPlayer.x) {
                ghost.setVelocityX(this.levelConfig.ghostSpeed * 0.5);
            } else {
                ghost.setVelocityX(-this.levelConfig.ghostSpeed * 0.5);
            }
            
            if (ghost.x < -50 || ghost.x > this.scale.width + 50) {
                ghost.disableBody(true, true);
            }
        });
    }
}

class GameOverScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOverScene' });
    }
    
    create() {
        const graphics = this.add.graphics();
        graphics.fillStyle(0x000000, 0.7);
        graphics.fillRect(0, 0, this.scale.width, this.scale.height);
        
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 50,
            '游戏结束',
            {
                font: 'bold 48px Arial',
                fill: '#ff0000'
            }
        ).setOrigin(0.5);
        
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 + 20,
            `最终分数: ${window.gameManager.gameData.player1Score}`,
            {
                font: '24px Arial',
                fill: '#fff'
            }
        ).setOrigin(0.5);
        
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 + 80,
            '点击重新开始按钮再试一次',
            {
                font: '18px Arial',
                fill: '#aaa'
            }
        ).setOrigin(0.5);
    }
}

class VictoryScene extends Phaser.Scene {
    constructor() {
        super({ key: 'VictoryScene' });
    }
    
    create() {
        const graphics = this.add.graphics();
        graphics.fillStyle(0x000000, 0.7);
        graphics.fillRect(0, 0, this.scale.width, this.scale.height);
        
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 80,
            '🎉 恭喜通关! 🎉',
            {
                font: 'bold 48px Arial',
                fill: '#ffd93d'
            }
        ).setOrigin(0.5);
        
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2,
            `最终分数: ${window.gameManager.gameData.player1Score}`,
            {
                font: '28px Arial',
                fill: '#6ab7ff'
            }
        ).setOrigin(0.5);
        
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 + 50,
            `总用时: ${window.gameManager.gameData.gameTime} 秒`,
            {
                font: '20px Arial',
                fill: '#aaa'
            }
        ).setOrigin(0.5);
        
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 + 100,
            '你成功帮助末影人收集了所有蛋糕!',
            {
                font: '18px Arial',
                fill: '#fff'
            }
        ).setOrigin(0.5);
        
        for (let i = 0; i < 20; i++) {
            this.time.delayedCall(i * 100, () => {
                const x = Phaser.Math.Between(0, this.scale.width);
                const particle = this.add.circle(x, -20, 8, Phaser.Math.RND.pick([0xff69b4, 0xffd93d, 0x6ab7ff, 0x00ff88]));
                
                this.tweens.add({
                    targets: particle,
                    y: this.scale.height + 50,
                    angle: 360,
                    duration: 2000 + Phaser.Math.Between(0, 1000),
                    onComplete: () => {
                        particle.destroy();
                    }
                });
            });
        }
    }
}

window.addEventListener('load', () => {
    window.gameManager.initGame();
});
