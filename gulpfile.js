const { src, dest, watch, parallel, series } = require('gulp');
const scss = require('gulp-sass')(require('sass'));
const browserSync = require('browser-sync').create();
const fileInclude = require('gulp-file-include');
const svgSprite = require('gulp-svg-sprite');
const clean = require('gulp-clean');
const autoprefixer = require('gulp-autoprefixer');
const cleanCss = require('gulp-clean-css');
const uglify = require('gulp-uglify');
const notify = require('gulp-notify');
const sourcemaps = require('gulp-sourcemaps');
const webp = require('gulp-webp');

// Конфигурация путей
const paths = {
  src: {
    html: './src/*.html',
    scss: './src/scss/**/*.scss',
    js: './src/js/**/*.js',
    img: './src/img/**/*',
    svg: './src/img/svg/*.svg',
    resources: './src/resources/**/*',
    fonts: './src/fonts/**/*'
  },
  build: {
    html: './dist/',
    css: './dist/css/',
    js: './dist/js/',
    img: './dist/img/',
    fonts: './dist/fonts/',
    resources: './dist/'
  },
  watch: {
    html: './src/**/*.html',
    scss: './src/scss/**/*.scss',
    js: './src/js/**/*.js',
    img: './src/img/**/*',
    svg: './src/img/svg/*.svg',
    resources: './src/resources/**/*',
    fonts: './src/fonts/**/*'
  },
  clean: './dist'
};

// Задача: Удаление папки dist
function cleanDist() {
  return src(paths.clean, { read: false, allowEmpty: true })
    .pipe(clean());
}

// Задача: Обработка HTML (с включениями)
function html() {
  return src(paths.src.html)
    .pipe(fileInclude({
      prefix: '@@',
      basepath: '@file'
    }))
    .pipe(dest(paths.build.html))
    .pipe(browserSync.stream());
}

// Задача: Компиляция SCSS
function styles() {
  return src(paths.src.scss)
    .pipe(sourcemaps.init())
    .pipe(scss({ outputStyle: 'expanded' }).on('error', notify.onError()))
    .pipe(autoprefixer({
      overrideBrowserslist: ['last 10 versions'],
      grid: true
    }))
    .pipe(dest(paths.build.css))
    .pipe(cleanCss({ level: { 1: { specialComments: 0 } } }))
    .pipe(sourcemaps.write('.'))
    .pipe(dest(paths.build.css))
    .pipe(browserSync.stream());
}

// Задача: Обработка JS
function scripts() {
  return src(paths.src.js)
    .pipe(sourcemaps.init())
    .pipe(fileInclude({
      prefix: '@@',
      basepath: '@file'
    }))
    .pipe(dest(paths.build.js))
    .pipe(uglify().on('error', notify.onError()))
    .pipe(sourcemaps.write('.'))
    .pipe(dest(paths.build.js))
    .pipe(browserSync.stream());
}

// Задача: SVG Спрайт (тот самый "use")
function svgSprites() {
  return src(paths.src.svg, { encoding: false })
    .pipe(svgSprite({
      mode: {
        stack: {
          sprite: "../sprite.svg" // Файл спрайта будет в dist/img/sprite.svg
        }
      },
    }))
    .pipe(dest(paths.build.img));
}

// Задача: Перенос ресурсов
function resources() {
  return src(paths.src.resources, { encoding: false })
    .pipe(dest(paths.build.resources));
}

// Задача: Перенос обычных изображений
function images() {
  return src(['./src/img/**/*', '!./src/img/svg/**'], { encoding: false })
    .pipe(dest(paths.build.img));
}

// Задача: Конвертация изображений в WebP
function imagesWebp() {
  return src(['./src/img/**/*.{jpg,jpeg,png}', '!./src/img/svg/**'], { encoding: false })
    .pipe(webp())
    .pipe(dest(paths.build.img));
}

// Задача: Перенос шрифтов
function fonts() {
  return src(paths.src.fonts, { encoding: false })
    .pipe(dest(paths.build.fonts));
}

// Слежение за файлами
function watching() {
  browserSync.init({
    server: {
      baseDir: "./dist"
    },
    notify: false
  });

  watch(paths.watch.html, html);
  watch(paths.watch.scss, styles);
  watch(paths.watch.js, scripts);
  watch(paths.watch.img, parallel(images, imagesWebp));
  watch(paths.watch.svg, svgSprites);
  watch(paths.watch.resources, resources);
  watch(paths.watch.fonts, fonts);
}

// Экспорт задач
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.svgSprites = svgSprites;
exports.imagesWebp = imagesWebp;
exports.fonts = fonts;
exports.cleanDist = cleanDist;

// Основные сценарии
exports.default = series(cleanDist, parallel(html, styles, scripts, resources, images, imagesWebp, svgSprites, fonts), watching);
exports.build = series(cleanDist, parallel(html, styles, scripts, resources, images, imagesWebp, svgSprites, fonts));
