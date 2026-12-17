// ===== シャドーイング用の文データ =====
// 毎週はこのファイルだけを貼り替えます（index.htmlはそのまま）。
// 1行 = 1文。   en: 英語 / ja: 日本語訳 / cat: 場面 / keep: true = 入れ替えない固定の文
// lang: "ru-RU" = ロシア語の声で読む（英語の文には不要）
// isNew: true = 今回新しく入った文（なくても動きます）
// player: 選手名（Notion「東京GS2026 選手メモ」の一言メモから作った文。表示用のメモで、なくても動きます）
// 文字の中に " を使うときは \" と書きます。行の最後のカンマは消さないでください。
//
// アスタナ用の文は sentences_astana.js に保管しています（読み込まれません）。

const SENTENCES_WEEK = "アスタナ世界選手権2027 取材用（2027年6月）全62文";

const SENTENCES = [

  // --- 覚える文 ---
  { en: "I'm trying to enjoy every moment.", ja: "一瞬一瞬を楽しもうとしています。", cat: "覚える文", isNew: true },
  { en: "It's a hard choice, not a sacrifice.", ja: "難しい選択であって、犠牲ではありません。", cat: "覚える文", isNew: true },
  { en: "I want to fight my way to LA.", ja: "戦ってLAへの道を進みたい。", cat: "覚える文", isNew: true },

  // --- 聞き返し・確認 ---
  { en: "Sorry, could you repeat that, please?", ja: "すみません、もう一度お願いできますか？", cat: "聞き返し", keep: true, isNew: true },
  { en: "Could you slow down a little, please?", ja: "もう少しゆっくりお願いできますか？", cat: "聞き返し", keep: true, isNew: true },
  { en: "I'm still learning English, so sorry if I'm hard to understand.", ja: "すみません、英語勉強中です。聞き取りにくかったらごめんなさい。", cat: "聞き返し", keep: true, isNew: true },
  { en: "Can I use a translation app, please?", ja: "翻訳アプリを使ってもいいですか？", cat: "聞き返し", isNew: true },
  { en: "Sorry, how do I say your name?", ja: "すみません、お名前はどう読みますか？", cat: "聞き返し", keep: true, isNew: true },
  { en: "Could you write your name here, please?", ja: "ここにお名前を書いてもらえますか？", cat: "聞き返し", keep: true, isNew: true },
  { en: "I'm not sure I understood. Could you write it down?", ja: "よく分からなかったので、書いてもらえますか？", cat: "聞き返し", keep: true },

  // --- 自己紹介・名刺 ---
  { en: "Здравствуйте", ja: "こんにちは", cat: "自己紹介", keep: true, lang: "ru-RU" },
  { en: "Меня зовут Ая.", ja: "私の名前はアヤです。", cat: "自己紹介", keep: true, isNew: true, lang: "ru-RU" },
  { en: "Hi, I'm Aya from eJudo, a Japanese judo website.", ja: "こんにちは、日本の柔道サイトeJudoのアヤです。", cat: "自己紹介" },
  { en: "I introduce the memorable life stories of overseas players.", ja: "海外の選手の印象的な人生ストーリーを紹介しています。", cat: "自己紹介", isNew: true },
  { en: "I'm not a judo expert, but I love watching judo.", ja: "私は柔道の専門家ではありませんが、柔道観戦が大好きです。", cat: "自己紹介", keep: true, isNew: true },
  { en: "I write a weekly column about overseas judo players.", ja: "海外の柔道選手について週一でコラムを書いています。", cat: "自己紹介", keep: true },
  { en: "Here's my card. Please scan the QR code.", ja: "名刺をどうぞ。QRコードを読み取ってください。", cat: "自己紹介", isNew: true },
  { en: "Do you have a minute for a quick question?", ja: "少しだけ質問してもいいですか？", cat: "自己紹介" },
  { en: "Can I walk with you and ask one quick question?", ja: "歩きながら、ひとつだけ質問してもいいですか？", cat: "自己紹介" },
  { en: "Thank you so much for your time.", ja: "お時間をいただき、ありがとうございました。", cat: "自己紹介" },

  // --- 許可・共通の質問 ---
  { en: "Do you mind if I record this?", ja: "録音してもいいですか？", cat: "許可と共通の質問" },
  { en: "Would it be okay if I quote you in my article?", ja: "お話を記事で使ってもいいですか？", cat: "許可と共通の質問" },
  { en: "Can I use what you just said?", ja: "今のお話を使ってもいいですか？", cat: "許可と共通の質問", isNew: true },
  { en: "Is it okay if I take a photo of you?", ja: "写真を撮ってもいいですか？", cat: "許可と共通の質問" },
  { en: "Looking back on your matches today, what do you think?", ja: "今日の試合を振り返っていかがですか？", cat: "許可と共通の質問", isNew: true },
  { en: "What do you enjoy most outside judo?", ja: "柔道以外で一番好きなことは何ですか？", cat: "許可と共通の質問", isNew: true },
  { en: "What's your impression of Japanese fans?", ja: "日本のファンの印象はどうですか？", cat: "許可と共通の質問" },
  { en: "How do you feel about today's result?", ja: "今日の結果をどう感じていますか？", cat: "許可と共通の質問" },
  { en: "Are you enjoying Astana so far?", ja: "ここまでアスタナは楽しめていますか？", cat: "許可と共通の質問", isNew: true },
  { en: "Could you say a few words to your fans in Japan?", ja: "日本のファンにひと言お願いできますか？", cat: "許可と共通の質問" },
  { en: "Do you have a favourite Japanese judoka?", ja: "好きな日本の柔道選手はいますか？", cat: "許可と共通の質問", isNew: true },
  { en: "What did you have for breakfast today?", ja: "今朝は何を食べましたか？", cat: "許可と共通の質問", keep: true, isNew: true },
  { en: "Just one last question.", ja: "最後にひとつだけ質問させてください。", cat: "許可と共通の質問" },
  { en: "Could you tell me the song you listen to most these days?", ja: "あなたが今一番よく聴く曲を教えてください。", cat: "許可と共通の質問", isNew: true },
  { en: "I love music from other countries.", ja: "海外の音楽が大好きです。", cat: "許可と共通の質問", isNew: true },
  { en: "I'd love to hear music from your country.", ja: "あなたの国の音楽をぜひ聴いてみたいです。", cat: "許可と共通の質問", isNew: true },
  { en: "Could you show me the title on your phone?", ja: "スマホで曲名を見せてもらえますか？", cat: "許可と共通の質問", isNew: true },
  { en: "Could I take a photo of the screen?", ja: "画面の写真を撮ってもいいですか？", cat: "許可と共通の質問", isNew: true },
  { en: "I'd like to share it on Instagram and tag you. Is that okay?", ja: "インスタで紹介してタグ付けしたいのですが、いいですか？", cat: "許可と共通の質問", isNew: true },

  // --- 選手ごとの話題 ---
  { en: "Did your family come to watch you today?", ja: "今日はご家族が応援に来ていますか？", cat: "選手ごとの話題" },
  { en: "I'm sure your family is very proud of you.", ja: "ご家族もきっと、とても誇りに思っていますよ。", cat: "選手ごとの話題", isNew: true },
  { en: "What do you always eat after the weigh-in?", ja: "減量明けに必ず食べるものは何ですか？", cat: "選手ごとの話題", isNew: true },
  { en: "Have you ever been to Japan?", ja: "日本に来たことはありますか？", cat: "選手ごとの話題", isNew: true },
  { en: "Do you try the local food when you compete abroad?", ja: "海外で大会がある時は現地の料理を食べますか？", cat: "選手ごとの話題", isNew: true },

  // --- 負けた直後の選手へ ---
  { en: "Sorry, I know this is a hard moment.", ja: "つらいときにすみません。", cat: "負けた選手へ" },
  { en: "You fought really well today.", ja: "今日は本当にいい試合でした。", cat: "負けた選手へ" },
  { en: "I'm a big fan, and I'll keep supporting you.", ja: "大ファンです。これからも応援しています。", cat: "負けた選手へ" },
  { en: "Please get some rest.", ja: "ゆっくり休んでくださいね。", cat: "負けた選手へ" },
  { en: "Thank you for agreeing to this interview.", ja: "インタビューを受けてくれてありがとう。", cat: "負けた選手へ", isNew: true },
  { en: "Thank you for the great match.", ja: "素晴らしい試合をありがとうございました。", cat: "負けた選手へ" },
  { en: "Good luck at your next tournament.", ja: "次の大会も頑張ってください。", cat: "負けた選手へ" },

  // --- スタッフ・受付 ---
  { en: "Excuse me, do you have a few minutes?", ja: "すみません、少しお時間ありますか？", cat: "スタッフと受付" },
  { en: "What's the hardest part of your job?", ja: "お仕事で一番大変なことは何ですか？", cat: "スタッフと受付" },
  { en: "What do you enjoy most about this work?", ja: "この仕事で一番やりがいを感じるのはどんなときですか？", cat: "スタッフと受付" },
  { en: "Thank you for all your hard work.", ja: "いつもお疲れさまです。", cat: "スタッフと受付" },
  { en: "Would it be okay to put your name and photo in my article?", ja: "お名前と写真を記事に載せてもいいですか？", cat: "スタッフと受付" },
  { en: "Where can I pick up my media pass?", ja: "メディアパスはどこで受け取れますか？", cat: "スタッフと受付" },
  { en: "Which areas am I allowed to go into?", ja: "私はどのエリアに入れますか？", cat: "スタッフと受付" },
  { en: "Am I allowed to take photos from here?", ja: "ここから写真を撮ってもいいですか？", cat: "スタッフと受付" },
  { en: "Are there any rules about recording interviews?", ja: "インタビューの録音について、決まりはありますか？", cat: "スタッフと受付" },
  { en: "Could you tell me where the mixed zone is?", ja: "ミックスゾーンはどこか教えてもらえますか？", cat: "スタッフと受付" },
  { en: "Where is the media working room?", ja: "メディア用の作業部屋はどこですか？", cat: "スタッフと受付" },

];

// ===== 選手ごとの1問の枠（読み込まれません） =====
// Notionの「東京GS2026 選手メモ」にSNSの話題が入ったら、{{ }} の部分を差し替えて上の「選手ごとの話題」に追加します。
// { en: "I saw your post about {{ここにSNSの話題}}. {{ひと言の感想}}", ja: "{{SNSの話題}}の投稿を見ました。{{ひと言の感想}}", cat: "選手ごとの話題" },
// { en: "I saw on Instagram that you {{ここにSNSの話題}}. {{ひとつだけ質問}}", ja: "インスタで{{SNSの話題}}と見ました。{{ひとつだけ質問}}", cat: "選手ごとの話題" },
// { en: "How is {{ここにペットや家族の話題}} doing?", ja: "{{ペットや家族の話題}}は元気ですか？", cat: "選手ごとの話題" },
// { en: "Congratulations on {{ここに時事ネタ}}!", ja: "{{時事ネタ}}、おめでとうございます！", cat: "選手ごとの話題" },
