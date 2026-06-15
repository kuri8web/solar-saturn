// サイト共通の情報。社名・電話番号などはすべて仮の値です。
export const site = {
	company: '株式会社 住まいの彩塗装',
	companyShort: '住まいの彩塗装',
	catch: '外壁塗装・リフォーム専門店',
	tel: '0120-123-456',
	telHours: '受付時間 9:00〜18:00（定休日：水曜）',
	address: '〒362-0000 埼玉県上尾市○○○町1-2-3',
};

// 電話番号を tel: リンク用に整形（ハイフン除去）
export const telHref = `tel:${site.tel.replace(/[^0-9]/g, '')}`;
