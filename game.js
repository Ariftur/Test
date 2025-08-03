const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  scene: {
    create: function () {
      this.add.text(100, 100, 'Moja gra działa!', { fontSize: '32px', fill: '#fff' });
    }
  }
};

const gra = new Phaser.Game(config);