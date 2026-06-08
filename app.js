const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const PLAYER_STORAGE_KEY = 'Yuwi'

const cd=$('.cd');
const heading = $('header h2')
const cdThumb = $('.cd-thumb')
const audio = $('#audio')
const playBtn = $('.btn-toggle-play');
const player = $('.player')
const progress = $('#progress');
const prevBtn = $('.btn-prev');
const nextBtn = $('.btn-next');
const randBtn = $('.btn-random');
const repeatBtn = $('.btn-repeat');
const playlist = $('.playlist');

const app = {
    currentIndex :0,
    isPlaying: false,
    isRandom: false,
    isRepeat: false,
    config: JSON.parse(localStorage.getItem(PLAYER_STORAGE_KEY)) || {},
    songs: [
        {
            name: 'Không Đợi Được Hoa Nở',
            singer: 'Phó Mộng Đồng',
            path: './assets/songs/Không Đợi Được Hoa Nở - Phó Mộng Đồng.mp3',
            image: './assets/img_songs/Không Đợi Được Hoa Nở.jpg'
        },
        {
            name: 'Chẩm Thán',
            singer: 'Trịnh Ngư',
            path: './assets/songs/Chẩm Thán - Trịnh Ngư.mp3',
            image: './assets/img_songs/Chẩm thán.jpg'
        },
        {
            name: 'Em của sau này sẽ ở đâu',
            singer: 'Thụ Trạch',
            path: './assets/songs/Em của sau này sẽ ở đâu - Thụ Trạch.mp3',
            image: './assets/img_songs/Sau này em ở đâu.jpg'
        },
        {
            name: 'For ya',
            singer: 'Tưởng Tiểu Ni',
            path: './assets/songs/For ya-Tưởng Tiểu Ni.mp3',
            image: './assets/img_songs/Forya.jpg'
        },
        {
            name: 'Bầu Trời Đầy Sao',
            singer: 'Ycccc',
            path: './assets/songs/Bầu Trời Đầy Sao Không Bằng Anh - Ycccc.mp3',
            image: './assets/img_songs/Bầu Trời Đầy Sao Không Bằng Anh - Ycccc.jpg'
        },
        {
            name: 'Thủy Triều',
            singer: 'Phó Mộng Đồng',
            path: './assets/songs/Thủy Triều-Phó Mộng Đồng.mp3',
            image: './assets/img_songs/Thuy Trieu.jpg'
        },
        {
            name: 'Tây Lâu Biệt Tự',
            singer: 'Doãn Tích Miên',
            path: './assets/songs/Tây Lâu Biệt Tự - Doãn Tích Miên.mp3',
            image: './assets/img_songs/Tây Lâu Biệt Tự.jpg'
        }],
    setConfig: function(key, value){
        this.config[key] = value;
        localStorage.setItem(PLAYER_STORAGE_KEY, JSON.stringify(this.config));
    },
    render: function(){
        const htmls = this.songs.map((song,index) => {
            return `
                <div class="song ${index === this.currentIndex ? 'active' : ''} " data-index = "${index}">
                    <div class="thumb" style="background-image: url('${song.image}')">
                    </div>
                    <div class="body">
                        <h3 class="title">${song.name}</h3>
                        <p class="author">${song.singer}</p>
                    </div>
                    <div class="option">
                        <i class="fas fa-ellipsis-h"></i>
                    </div>
                </div>
            `
        })
        $('.playlist').innerHTML = htmls.join('')
    }, // Dùng để lọc và xuất ra các bài hát

    difineProperties: function(){
        Object.defineProperty(this,'currentSong',{
            get: function(){
                return this.songs[this.currentIndex];
            }
        })
        
    },// Thêm thuộc tính CurrentSongs vào Object app

    handleEvents: function(){
        const _this = this;
        const cdWidth = cd.offsetWidth;
        

        // Xử lý CD quay / dừng
        const cdThumbAnimate = cdThumb.animate([
            {
                transform: 'rotate(360deg)'
            }
        ],{
            duration: 10000, // 10000ms = 10s
            iretations: Infinity
        })

        //Dừng lúc chưa phát nhạc
        cdThumbAnimate.pause();

        // Dùng để thu nhỏ và làm mờ khi cuộn xuống
        document.onscroll = function () {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const newCdWidth = cdWidth - scrollTop;
      
            cd.style.width = newCdWidth > 0 ? newCdWidth + 'px' : 0;
            cd.style.opacity = newCdWidth / cdWidth;
          };
        
        // Xử lý khi click play
        playBtn.onclick = function() {
            if (_this.isPlaying) {
                audio.pause();
            }else {
                audio.play();
            }
        }

        //Khi play

        audio.onplay = function() {
            _this.isPlaying = true
            player.classList.add('playing')
        }

        audio.onpause = function() {
            _this.isPlaying = false;
            player.classList.remove('playing')
        }

        // Tiến độ bài hát
        audio.ontimeupdate = function () {
            if (audio.duration) {
                const progressPercent = Math.floor(audio.currentTime / audio.duration *100);
                progress.value = progressPercent;
            }
        }

        //Xử lý khi tua
        progress.onchange = function(e) {
            const seekTime = audio.duration *(e.target.value/100);
            audio.currentTime = seekTime;
        }  

        //Xử lý khi chuyển bài

        //Tiến
        nextBtn.onclick = function() {
            if (_this.isRandom){
                _this.RandomSong()
            }else {
                _this.nextSong();
            }
            audio.play();
            _this.render();
            _this.ScrollToActiveSong();
        }

        //Lùi
        prevBtn.onclick = function () {
            if (_this.isRandom){
                _this.RandomSong()
            }else {
                _this.prevSong();
            }
            audio.play();
            _this.render();
            _this.ScrollToActiveSong()
        }
        // Bật/tắt chế độ random
        randBtn.onclick = function(e) {
            _this.isRandom =!_this.isRandom;
            _this.setConfig('isRandom', _this.isRandom)
            randBtn.classList.toggle('active',_this.isRandom)
            
        }

        repeatBtn.onclick = function(e) {
            _this.isRepeat = !_this.isRepeat
            _this.setConfig('isRepeat', _this.isRepeat)
            repeatBtn.classList.toggle('active', _this.isRepeat);
        }

        audio.onended = function() {
            if (_this.isRepeat){
                audio.play();
            }else {
                nextBtn.click();
            }
        }

        playlist.onclick = function(e) {
            const songNode = e.target.closest('.song:not(.active)');

            if (songNode || e.target.closest('.option')){

                if (songNode){
                    _this.currentIndex = Number(songNode.dataset.index);
                    _this.loadCurrentSong();
                    _this.render();
                    audio.play();
                }
            }
        }
    },
    ScrollToActiveSong: function() {
        setTimeout(()=>{
            $('.song.active').scrollIntoView(
                {
                    behavior: "smooth",
                    block: 'nearest',
                }
            );
        }, 500)
    },

    loadCurrentSong: function() {
        heading.textContent = this.currentSong.name;
        cdThumb.style.backgroundImage = `url('${this.currentSong.image}')`;
        audio.src = this.currentSong.path;

    },// update từng thuộc tính của bài hát name author singer image

    loadConfig: function() {
        this.isRandom = this.config.isRandom;
        this.isRepeat = this.config.isRepeat;
    },
    nextSong: function() {
        this.currentIndex++;
        if (this.currentIndex == this.songs.length){
            this.currentIndex = 0;
        }
        this.loadCurrentSong();
    },

    prevSong: function () {
        if (this.currentIndex == 0){
            this.currentIndex = this.songs.length-1;
        }else {            
            this.currentIndex--;
        }
        this.loadCurrentSong();
    },

    RandomSong: function () {
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * this.songs.length)
        } while (newIndex === this.currentIndex)
        this.currentIndex = newIndex;
        this.loadCurrentSong()
    },

    start: function(){
        this.loadConfig();
        // Định nghĩa thuộc tính
        this.difineProperties();

        // Lắng nghe / xử lý các sự kiện (DOM events)
        this.handleEvents();

        // render playlist
        this.render();

        // Tải thông tin bài hát
        this.loadCurrentSong();

        randBtn.classList.toggle('active',this.isRandom)
        repeatBtn.classList.toggle('active', this.isRepeat)
    }
}
app.start();
