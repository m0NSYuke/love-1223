将你喜欢且合法拥有的音乐文件（支持 .mp3 / .m4a / .ogg / .wav）放入本目录（d:\Loveproject\audio\），例如：
  - blue-bird.mp3   （《Blue Bird》— 丁当 / 《半是蜜糖半是伤》OST）
  - song-2.mp3      （其他你们喜欢的歌）

然后在 manifest.json 的 "tracks" 数组里添加曲目信息（或直接把音频文件发给 AI 助手帮你配置并一键推送到 GitHub Pages）即可永久在线播放！

manifest.json 示例：
{
  "tracks": [
    {
      "id": "blue-bird",
      "title": "Blue Bird",
      "artist": "丁当 · 《半是蜜糖半是伤》OST",
      "src": "audio/blue-bird.mp3",
      "quote": "Blue bird singing in the tree · 倒数三二一，向你奔赴"
    }
  ]
}
