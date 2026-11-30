function cyrlat() {
	document.transcription.text2.value = document.transcription.text1.value
		.replace(/'/g, "ʼ")
		.replace(/ˈ/g, "ʼ")
		.replace(/’/g, "ʼ")
		.replace(/ʼ/g, "ʼ")
		.replace(/‘/g, "ʼ")
		.replace(/ʻ/g, "ʼ")
		.replace(/´/g, "ʼ")
		.replace(/`/g, "ʼ")
		.replace(/ʿ/g, "ʼ")
		.replace(/ʹ/g, "ʼ")
		.replace(/ˊ/g, "ʼ")
		.replace(/׳/g, "ʼ")
		.replace(/′/g, "ʼ")
		.replace(/ʽ/g, "ʼ")
		.replace(/ߵ/g, "ʼ")
		.replace(/՚/g, "ʼ")
		.replace(/ߴ/g, "ʼ")
		.replace(/᾿/g, "ʼ")
		.replace(/ՙ/g, "ʼ")
		.replace(/῾/g, "ʼ")
		.replace(/‛/g, "ʼ")
		.replace(/ʾ/g, "ʼ")
		.replace(/՛/g, "ʼ")
		.replace(/ˋ/g, "ʼ")

		.replace(/sh/g, "sʼh")
		.replace(/Sh/g, "Sʼh")
		.replace(/SH/g, "SʼH")

		.replace(/(\p{Lu})Ş/ug, "$1SH")
		.replace(/(\p{Lu})(\p{Lu}) Ş/ug, "$1$2 SH")
		.replace(/Ş (\p{Lu})(\p{Lu})/ug, "SH $1$2")
		.replace(/Ş(\p{Lu})/ug, "SH$1")
		.replace(/Ş/g, "Sh")
		.replace(/ş/g, "sh")

		.replace(/(\p{Lu})[CÇ]/ug, "$1CH")
		.replace(/(\p{Lu})(\p{Lu}) [CÇ]/ug, "$1$2 CH")
		.replace(/[CÇ] (\p{Lu})(\p{Lu})/ug, "CH $1$2")
		.replace(/[CÇ](\p{Lu})/ug, "CH$1")
		.replace(/[CÇ]/g, "Ch")
		.replace(/[cç]/g, "ch")

		.replace(/ö/g, "oʻ")
		.replace(/Ö/g, "Oʻ")
		.replace(/ğ/g, "gʻ")
		.replace(/Ğ/g, "Gʻ")

		.replace(/oʻʼ/g, "oʻ")
		.replace(/Oʻʼ/g, "Oʻ");
}

function latcyr() {
	document.transcription.text2.value = document.transcription.text2.value
		.replace(/['ˈ’ʼ‘ʻ´`ʿʹˊ׳′ʽߵ՚ߴ᾿ՙ῾‛ʾ՛ˋ]/g, "ʼ")
		.replace(/([OoGg])ʼ/g, "$1ʻ");
	
	document.transcription.text1.value = document.transcription.text2.value
		.replace(/'/g, "ʼ")
		.replace(/ˈ/g, "ʼ")
		.replace(/’/g, "ʼ")
		.replace(/ʼ/g, "ʼ")
		.replace(/‘/g, "ʼ")
		.replace(/ʻ/g, "ʼ")
		.replace(/´/g, "ʼ")
		.replace(/`/g, "ʼ")
		.replace(/ʿ/g, "ʼ")
		.replace(/ʹ/g, "ʼ")
		.replace(/ˊ/g, "ʼ")
		.replace(/׳/g, "ʼ")
		.replace(/′/g, "ʼ")
		.replace(/ʽ/g, "ʼ")
		.replace(/ߵ/g, "ʼ")
		.replace(/՚/g, "ʼ")
		.replace(/ߴ/g, "ʼ")
		.replace(/᾿/g, "ʼ")
		.replace(/ՙ/g, "ʼ")
		.replace(/῾/g, "ʼ")
		.replace(/‛/g, "ʼ")
		.replace(/ʾ/g, "ʼ")
		.replace(/՛/g, "ʼ")
		.replace(/ˋ/g, "ʼ")

		.replace(/oʼ/g, "oʻ")
		.replace(/Oʼ/g, "Oʻ")
		.replace(/gʼ/g, "gʻ")
		.replace(/Gʼ/g, "Gʻ")

		.replace(/oʻ/g, "ö")
		.replace(/Oʻ/g, "Ö")
		.replace(/gʻ/g, "ğ")
		.replace(/Gʻ/g, "Ğ")

		.replace(/ch/g, "ç")
		.replace(/Ch/g, "Ç")
		.replace(/CH/g, "Ç")

		.replace(/sh/g, "ş")
		.replace(/Sh/g, "Ş")
		.replace(/SH/g, "Ş")

		.replace(/sʼh/g, "sh")
		.replace(/Sʼh/g, "Sh")
		.replace(/SʼH/g, "SH")

		.replace(/löbat/g, "löʼbat")
		.replace(/möjaz/g, "möʼjaz")
		.replace(/möjiza/g, "möʼjiza")
		.replace(/mötabar/g, "möʼtabar")
		.replace(/mötad/g, "möʼtad")
		.replace(/mötazila/g, "möʼtazila")
		.replace(/mötariza/g, "möʼtariza")
		.replace(/Löbat/g, "Löʼbat")
		.replace(/Möjaz/g, "Möʼjaz")
		.replace(/Möjiza/g, "Möʼjiza")
		.replace(/Mötabar/g, "Möʼtabar")
		.replace(/Mötad/g, "Möʼtad")
		.replace(/Mötazila/g, "Möʼtazila")
		.replace(/Mötariza/g, "Möʼtariza")
		.replace(/LÖBAT/g, "LÖʼBAT")
		.replace(/MÖJAZ/g, "MÖʼJAZ")
		.replace(/MÖJIZA/g, "MÖʼJIZA")
		.replace(/MÖTABAR/g, "MÖʼTABAR")
		.replace(/MÖTAD/g, "MÖʼTAD")
		.replace(/MÖTAZILA/g, "MÖʼTAZILA")
		.replace(/MÖTARIZA/g, "MÖʼTARIZA");
}

function copy1() {
	navigator.clipboard.writeText(document.transcription.text1.value);
}

function copy2() {
	navigator.clipboard.writeText(document.transcription.text2.value);
}
