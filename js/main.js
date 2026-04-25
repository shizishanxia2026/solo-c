const { createApp, ref, reactive, onMounted, onUnmounted, watch } = Vue;

const app = createApp({
    setup() {
        const gameStarted = ref(false);
        const gameOver = ref(false);
        const gameWon = ref(false);
        const levelTransitioning = ref(false);
        
        const player1Health = ref(100);
        const player2Health = ref(100);
        const player1Score = ref(0);
        const tntCount = ref(5);
        const currentLevel = ref(1);
        const nextLevel = ref(2);
        const gameTime = ref(0);
        const finalScore = ref(0);
        const totalTime = ref(0);
        
        let gameInstance = null;
        let gameTimeInterval = null;
        
        const startGame = () => {
            gameStarted.value = true;
            gameOver.value = false;
            gameWon.value = false;
            player1Health.value = 100;
            player2Health.value = 100;
            player1Score.value = 0;
            tntCount.value = 5;
            currentLevel.value = 1;
            gameTime.value = 0;
            
            if (gameTimeInterval) {
                clearInterval(gameTimeInterval);
            }
            
            gameTimeInterval = setInterval(() => {
                gameTime.value++;
            }, 1000);
            
            if (window.gameManager) {
                window.gameManager.startGame();
            }
        };
        
        const restartGame = () => {
            if (gameTimeInterval) {
                clearInterval(gameTimeInterval);
            }
            
            if (window.gameManager) {
                window.gameManager.destroy();
            }
            
            startGame();
        };
        
        const updateUI = (data) => {
            if (data.player1Health !== undefined) {
                player1Health.value = data.player1Health;
            }
            if (data.player2Health !== undefined) {
                player2Health.value = data.player2Health;
            }
            if (data.player1Score !== undefined) {
                player1Score.value = data.player1Score;
            }
            if (data.tntCount !== undefined) {
                tntCount.value = data.tntCount;
            }
            if (data.currentLevel !== undefined) {
                currentLevel.value = data.currentLevel;
            }
        };
        
        const showGameOver = (score) => {
            gameOver.value = true;
            finalScore.value = score;
            if (gameTimeInterval) {
                clearInterval(gameTimeInterval);
            }
        };
        
        const showVictory = (score, time) => {
            gameWon.value = true;
            finalScore.value = score;
            totalTime.value = time;
            if (gameTimeInterval) {
                clearInterval(gameTimeInterval);
            }
        };
        
        const showLevelTransition = (level) => {
            levelTransitioning.value = true;
            nextLevel.value = level;
            
            setTimeout(() => {
                levelTransitioning.value = false;
            }, 2000);
        };
        
        onMounted(() => {
            window.vueApp = {
                updateUI,
                showGameOver,
                showVictory,
                showLevelTransition
            };
        });
        
        onUnmounted(() => {
            if (gameTimeInterval) {
                clearInterval(gameTimeInterval);
            }
            if (window.gameManager) {
                window.gameManager.destroy();
            }
        });
        
        return {
            gameStarted,
            gameOver,
            gameWon,
            levelTransitioning,
            player1Health,
            player2Health,
            player1Score,
            tntCount,
            currentLevel,
            nextLevel,
            gameTime,
            finalScore,
            totalTime,
            startGame,
            restartGame
        };
    }
});

app.mount('#app');
