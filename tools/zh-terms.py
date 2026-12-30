#!/usr/bin/env python3
"""Fixes Chinese terms that automatic script conversion gets wrong. Run after any page is regenerated or converted.
zh/ = Hong Kong Traditional, cn/ = Mainland Simplified. From the visitor-panel review, 23 Dec 2026."""
import glob
ZH = [('交易物件', '交易對手'), ('評估的物件是', '評估的對象是'), ('獲髮', '獲發'), ('郵箱', '電郵'), ('產品質量和', '產品品質和'), ('產品、質量、', '產品、品質、'),
      ('運營', '營運'), ('高校及', '大學及'), ('釋出', '發佈'), ('由人工稽核', '由專人審核'), ('合作伙伴', '合作夥伴'), ('信任差距', '信任落差'),
      ('進階會員為付費', '進階會籍為付費'), ('五個部分', '五大板塊'), ('非營利', '非牟利'), ('工作日', '工作天'), ('賬戶', '帳戶'), ('AI 能見度', 'AI 可見度')]
CN = [('营运', '运营'), ('打入一个市场', '进入一个市场'), ('页尾', '页脚'), ('导览列', '导航栏'), ('弹出视窗', '弹窗'), ('结帐', '结账'), ('结构化资料', '结构化数据'),
      ('机械人验证', '人机验证'), ('杂凑', '哈希'), ('金钥', '密钥'), ('黄密钥匙', '黄金钥匙'), ('自订', '自定义'), ('搜寻引擎', '搜索引擎'), ('数码技术', '数字技术'), ('引致的', '导致的'), ('惟须', '但须'),
      ('信任落差', '信任差距'), ('五个部分', '五大板块'), ('个人资料', '个人信息'), ('联系资料', '联系方式'), ('资料保存', '数据存储'), ('进阶会员为付费', '进阶会籍为付费'),
      ('请邮件 secretariat', '请发邮件至 secretariat'), ('会员邮件', '会员邮箱'), ('AI 能见度', 'AI 可见度')]
def run():
    for pat, terms in ((['zh/**/*.html', 'assets/js/zh-*.js'], ZH), (['cn/**/*.html', 'assets/js/cn-*.js'], CN)):
        for f in sorted({x for p in pat for x in glob.glob(p, recursive=True)}):
            if f.endswith('cn-t2s.js') or '/admin/' in f: continue
            s = o = open(f, encoding='utf-8').read()
            for a, b in terms: s = s.replace(a, b)
            if '/' in f and f.startswith('cn/'): s = s.replace('「', '“').replace('」', '”')
            if s != o: open(f, 'w', encoding='utf-8').write(s); print('fixed', f)
if __name__ == '__main__': run()
