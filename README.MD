# D&D5版用 日本語化モッド

* **製作者**: Brother Sharp (ディスコード：Brother Sharp#6921)
* **翻訳ファイル提供者**: [Brother Sharp, Asami, touge]
* **ベーシックルール整備協力者**: [TAKUMI]
* **SRD整備訳協力者**: [SIM_KAZ, TAKUMI, のらせす, コーラ, うどんみ, くろたる, アイリッシュ, なる, kenken, しきちきん, takagi, SikaZika, Jean.N, 弌鳥トリィ, B03, Corsha, SIM]
* **マニフェスト対象 dnd5e バージョン**: **6.1.1**
* **マニフェスト対象 Foundry VTT**: **14.367以降**（verified 14）

> 言語ファイルは **dnd5e 6.1.1** の英語ファイルに更新されています（[参照元](https://github.com/foundryvtt/dnd5e/blob/bc1b2c921e2f306dc5079f8de883ad64607118a6/lang/en.json)、[ライセンス](docs/dnd5e-license.txt)）。一部の翻訳は[6.0作業線](https://github.com/kenken-trpg/dnd5eja/tree/153d40a57378dbfd909fc212c9d902c7efe432c8)を参考にしています。
> 6.1.1で構造が変わった7つのキーは5.3と共存できないため、5.3では一部の表示が翻訳されない場合があります。マニフェストは6.1.1を対象としていますが、言語ファイル以外の6.1.1対応は未検証です。

> このブランチ（`maintenance/5.3`）は **dnd5e 5.3.x / Foundry V13–14** 向けのメンテ線です。  
> **いまの `master` は当面 5.3 相当のまま**です。**dnd5e 6.0 / Foundry 14.359+** 向けは作業ブランチ `feature/dnd5e-6.0` を利用してください（将来 `master` へマージ予定）。  
> 検証ピン: [`docs/dnd5e-pin-5.3.txt`](docs/dnd5e-pin-5.3.txt)

＊現在は2024年版の対応を暫定的に行っています。下の説明が完成するまで時間がかかります。
使用はできますが、不自然な翻訳に気づきましたら教えて下さい。

### インストール方法

以下のリンクをモッドとしてインストールしてください。

* 本線（master・当面 5.3 相当）: https://raw.githubusercontent.com/BrotherSharper/dnd5eja/master/module.json
* 5.3 メンテ線（upstream）: https://raw.githubusercontent.com/BrotherSharper/dnd5eja/maintenance/5.3/module.json
* 5.3 メンテ線（fork・upstream 反映前の開発用）: https://raw.githubusercontent.com/kenken-trpg/dnd5eja/maintenance/5.3/module.json
* 6.0 作業線（fork）: https://raw.githubusercontent.com/kenken-trpg/dnd5eja/feature/dnd5e-6.0/module.json

### 内容
D&D5版システム用の翻訳ファイルおよび辞典が追加されます。ベーシックルール（整備：TAKUMIさん）およびSRD（整備：オンセ工房サーバのみなさん）の辞典も中に含まれています。
さらに、D&D2024をFVTTで購入した方はフリールールのデータも日本語で利用できるようになります。

#### SRD
* クラス（自動レベルアップ付き）
* サブクラス
* クラス特徴
* 種族特徴
* 呪文
* アイテム＆アイテムリスト
* マジックアイテム（アイテムに含まれる）
* NEW すべてのモンスター

#### SRD 2024（暫定）
* クラス、起源、特技、呪文、装備、アクター、表、ルール、モンスターの特徴の`*24`辞典に対応しています。一部の項目は英語のままです。
* 取り込んだ辞典はdnd5e 6.0用のため、6.1.1では旧版の文章が残る場合があります。6.1のadvancementを翻訳する際は`name`キーを使ってください。旧形式の`title`だけの項目は原文を保持します。
* Babele 2.8.0以降が必要です。[translate-dnd5e-sdr2-ja](https://github.com/kenken-trpg/translate-dnd5e-sdr2-ja)とは同時に有効にしないでください。同じ辞典の翻訳が重複します。
* 翻訳元とライセンスは[SRD 2024の権利表記](compendium/SRD-2024-NOTICE.txt)を参照してください。

#### ベーシックルール
* すべてのルール
* 種族
* 背景
* クラス
* クラス特徴

#### フリールール https://note.com/brothersharp/n/nf606c79c1819
* 装備品
* 今後ほかも追加予定

このモッドを使用するには先にモッドとしてインストールし、ゲーム内でモッドを有効化する必要があります。

### 何か足りませんか？

SRDに入っているはずなのに載っていないアイテムや、法律上変えざるをえなかなった特徴名のより良い翻訳を提案したい方は以下のいずれかの方法でお願いします。
* http://discord.gg/vM4YM27 に入室しご提案ください。
* PRを送ってください。
* Issueを作ってください。

### 本体の日本語化
オンセ工房FoundryVTT本体の日本語化はこちらからどうぞ

* https://github.com/BrotherSharper/foundryVTTja

### このModへの要望

このModに何かを追加したい場合はプルリクエスト、Issueまたはオンセ工房サーバよりご相談ください。

### このModを自分の作品や動画等で使いたい方（2021/12/01日より適用）

このMod（D&D５版用日本語化モッド）は現在もオンセ工房（Foundry VTT）日本コミュニティによって維持管理されています。ご自由にお使いいただけます。

このMod自体へのクレジットは任意ですが、SRD 2024の素材および翻訳には[権利表記](compendium/SRD-2024-NOTICE.txt)の条件が適用されます。FVTTとこのModの活動を広めている方の励みになりますので良ければ以下の内容を記載いただくようお願いします。
* https://twitter.com/FoundryVTT_JP または http://discord.gg/vM4YM27

ただし、ここにはHJ配布の対訳語表の中身が含まれています。これらの訳語に対する権利はHJに帰属します。
http://hobbyjapan.co.jp/dd/support/Dic5eAll.txt
