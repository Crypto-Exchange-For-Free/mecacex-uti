import logoImage from './logo.webp';
import canvasImage from './canvas.webp';
import logoGif from './home-logo.gif';

const home = {
	discord: require('./discord.svg').default,
	twitter: require('./twitter.svg').default,
	x: require('./x.svg').default,
	coin: require('./coin.svg').default,
	step: require('./step.svg').default,
	telegram: require('./telegram.svg').default,
	tradingView: require('./tradingView.svg').default,
	global: require('./global.svg').default,
	protection: require('./protection.svg').default,
	logo: logoImage,
    logoGif: logoGif,
	qrCode: require('./qrCode.svg').default,
	canvas: canvasImage,
	apple: require('./apple.svg').default,
	android: require('./android.svg').default,
	googlePlay: require('./googlePlay.svg').default,
	api: require('./cog.svg').default,

	introBackground1: require('./introduction/background1.svg').default,
	introImage1: require("./introduction/image1.svg").default,
	introImage2: require("./introduction/image2.svg").default,
	introImage3: require("./introduction/image3.svg").default,
	introImage4: require("./introduction/image4.svg").default,
};

export default home;
