/**
 * Renderer.js - Gerenciamento de renderização do jogo
 * Encapsula: draw, particles, effects, HUD
 */

class Renderer {
  constructor(gameState) {
    this.game = gameState;
    this.assetMap = {};
  }
  
  /**
   * Carrega assets SVG
   */
  loadAssets() {
    const assetPaths = {
      'player': './assets/images/player.svg',
      'ground': './assets/images/ground.svg',
      'water': './assets/images/water.svg',
      'special': './assets/images/special.svg',
      'building': './assets/images/building.svg',
      'tree': './assets/images/tree.svg',
      'roof': './assets/images/roof.svg',
      'asphalt': './assets/images/asphalt.svg',
      'car': './assets/images/car.svg',
      'car_blue': './assets/images/car_blue.svg',
      'car_green': './assets/images/car_green.svg'
    };
    
    Object.entries(assetPaths).forEach(([key, path]) => {
      const img = new Image();
      img.src = path;
      this.assetMap[key] = img;
    });
  }
  
  /**
   * Renderiza frame completo
   */
  render() {
    const ctx = this.game.ctx;
    const canvas = this.game.canvas;
    
    // Limpa canvas
    ctx.fillStyle = '#e8f4f8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Renderiza fundo baseado no nível
    if (this.game.currentLevel?.type === 'water') {
      this.drawWaterLevel(ctx, canvas);
    } else if (this.game.currentLevel?.type === 'forest') {
      this.drawForestLevel(ctx, canvas);
    } else if (this.game.currentLevel?.type === 'city') {
      this.drawCityLevel(ctx, canvas);
    }
    
    // Renderiza entidades
    this.drawEntities(ctx);
    
    // Renderiza jogador
    this.drawPlayer(ctx);
    
    // Renderiza efeitos
    this.drawEffects(ctx);
    
    // Renderiza partículas
    this.drawParticles(ctx);
  }
  
  /**
   * Renderiza nível água (Belém)
   */
  drawWaterLevel(ctx, canvas) {
    // Desenha rio
    this.drawWaterBand(ctx, canvas);
    
    // Desenha zonas especiais (poluição)
    this.drawSpecialZones(ctx, canvas);
    
    // Desenha poluição de água
    this.drawWaterPollution(ctx);
  }
  
  /**
   * Renderiza nível floresta (Amazônia)
   */
  drawForestLevel(ctx, canvas) {
    this.drawGround(ctx, canvas);
    this.drawSpecialZones(ctx, canvas);
  }
  
  /**
   * Renderiza nível cidade (São Paulo)
   */
  drawCityLevel(ctx, canvas) {
    this.drawGround(ctx, canvas);
    this.drawSpecialZones(ctx, canvas);
  }
  
  /**
   * Desenha banda de água
   */
  drawWaterBand(ctx, canvas) {
    const cleanliness = this.game.metrics.riverCleanliness;
    
    // Cor dinâmica baseada na limpeza
    let color = `rgb(${Math.floor(100 + cleanliness * 155)}, ${Math.floor(100 + cleanliness * 155)}, ${Math.floor(200 + cleanliness * 55)})`;
    
    ctx.fillStyle = color;
    ctx.fillRect(280, 60, 80, 360);
    
    // Efeito de transição
    if (cleanliness < 1) {
      ctx.fillStyle = 'rgba(139, 69, 19, 0.3)';
      ctx.fillRect(280, 60, 80, 360 * (1 - cleanliness));
    }
  }
  
  /**
   * Desenha zonas especiais (entidades especiais)
   */
  drawSpecialZones(ctx, canvas, color = null) {
    if (!this.game.currentLevel || !this.game.currentLevel.specialPositions) return;
    
    ctx.fillStyle = color || 'rgba(255, 0, 0, 0.2)';
    ctx.strokeStyle = 'rgba(255, 0, 0, 0.5)';
    ctx.lineWidth = 2;
    
    for (const pos of this.game.currentLevel.specialPositions) {
      ctx.fillRect(pos.x, pos.y, 64, 64);
      ctx.strokeRect(pos.x, pos.y, 64, 64);
    }
  }
  
  /**
   * Desenha poluição de água
   */
  drawWaterPollution(ctx) {
    const positions = this.game.currentLevel?.pollutionPositions || [];
    
    for (const pos of positions) {
      // Óleo/lixo
      ctx.fillStyle = 'rgba(101, 67, 33, 0.6)';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  /**
   * Desenha solo/fundo genérico
   */
  drawGround(ctx, canvas) {
    ctx.fillStyle = '#90EE90';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  
  /**
   * Renderiza entidades do mapa
   */
  drawEntities(ctx) {
    for (const entity of this.game.entities) {
      // Desenha posição e tipo
      const asset = this.assetMap[entity.type];
      
      if (asset && asset.complete) {
        ctx.drawImage(asset, entity.x, entity.y, 48, 48);
      } else {
        // Fallback: retângulo colorido
        ctx.fillStyle = entity.color || '#999';
        ctx.fillRect(entity.x, entity.y, 48, 48);
      }
      
      // Desenha hitbox em modo debug
      if (entity.interactive) {
        ctx.strokeStyle = 'rgba(0, 255, 0, 0.5)';
        ctx.lineWidth = 1;
        ctx.strokeRect(entity.x - 20, entity.y - 20, 88, 88);
      }
    }
  }
  
  /**
   * Desenha jogador
   */
  drawPlayer(ctx) {
    const p = this.game.player;
    
    // Desenha sombra
    this.drawShadow(ctx, p);
    
    // Desenha sprite do jogador
    const asset = this.assetMap['player'];
    if (asset && asset.complete) {
      ctx.drawImage(asset, p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    } else {
      // Fallback: círculo azul
      ctx.fillStyle = '#2196F3';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Desenha range de interação
    ctx.strokeStyle = 'rgba(255, 255, 0, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, this.game.interaction.range, 0, Math.PI * 2);
    ctx.stroke();
  }
  
  /**
   * Desenha sombra do jogador
   */
  drawShadow(ctx, player) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 14, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  
  /**
   * Renderiza efeitos (heal, success, etc)
   */
  drawEffects(ctx) {
    const now = performance.now();
    
    for (const effect of this.game.effects) {
      const elapsed = now - effect.startTime;
      const progress = elapsed / effect.duration;
      
      if (progress >= 1) continue;
      
      const opacity = 1 - progress;
      
      if (effect.type === 'heal') {
        ctx.fillStyle = `rgba(0, 255, 0, ${opacity * 0.7})`;
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, 10 + progress * 20, 0, Math.PI * 2);
        ctx.fill();
      } else if (effect.type === 'success') {
        ctx.fillStyle = `rgba(0, 200, 0, ${opacity * 0.7})`;
        ctx.beginPath();
        ctx.arc(effect.x, effect.y, 15 + progress * 25, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    // Remove efeitos expirados
    this.game.effects = this.game.effects.filter(e => {
      return (performance.now() - e.startTime) < e.duration;
    });
  }
  
  /**
   * Renderiza partículas
   */
  drawParticles(ctx) {
    for (const particle of this.game.particles) {
      ctx.fillStyle = `rgba(${particle.r}, ${particle.g}, ${particle.b}, ${particle.alpha})`;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  /**
   * Atualiza HUD
   */
  updateHud() {
    if (this.game.hud.name) {
      this.game.hud.name.textContent = this.game.currentLevel?.name || 'Nível Desconhecido';
    }
    
    if (this.game.hud.goal) {
      this.game.hud.goal.textContent = this.game.currentLevel?.goal || 'Complete o objetivo';
    }
    
    // Atualiza métricas
    this.updateMetricsDisplay();
  }
  
  /**
   * Atualiza display de métricas
   */
  updateMetricsDisplay() {
    const metricsElement = document.getElementById('metrics');
    if (!metricsElement) return;
    
    const xp = this.game.player.xp || 0;
    const river = Math.round(this.game.metrics.riverCleanliness * 100);
    const forest = Math.round(this.game.metrics.forestHealth * 100);
    const co2 = Math.round(this.game.metrics.co2Level);
    const time = Math.round((performance.now() - this.game.levelStartTime) / 1000);
    
    metricsElement.innerHTML = `
      <span title="Experiência">⭐ ${xp}</span>
      <span title="Tempo">⏱️ ${time}s</span>
      <span title="Rio">💧 ${river}%</span>
      <span title="Floresta">🌳 ${forest}%</span>
      <span title="CO₂">💨 ${co2}</span>
    `;
  }
}
