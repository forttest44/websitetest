
const Storage = {
    get(key, fallback = 0) {
      try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
      } catch {
        return fallback;
      }
    },
  
    set(key, value) {
      localStorage.setItem(key, JSON.stringify(value));
    },
  
    saveHighScore(game, score) {
      const key = "highscore_" + game;
      const best = this.get(key, 0);
  
      if (score > best) {
        this.set(key, score);
        return score;
      }
  
      return best;
    }
  };
  