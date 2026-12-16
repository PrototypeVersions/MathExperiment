# Reproducible share card. The supplied artwork is reused as a visual mark.
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
root=Path(__file__).resolve().parents[1]
im=Image.open(root/'assets/discovery-mark.webp').convert('RGB')
can=Image.new('RGB',(1200,630),'#0b0b0b')
d=ImageDraw.Draw(can)
im=im.resize((448,448),Image.Resampling.LANCZOS)
can.paste(im,(732,84))
serif='/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'
sans='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
d.line((52,46,1148,46),fill='#666666',width=2)
d.line((52,584,1148,584),fill='#666666',width=2)
d.text((54,98),'INDEPENDENT MATHEMATICS RESEARCH',font=ImageFont.truetype(sans,20),fill='#bcbcbc')
f=ImageFont.truetype(serif,76)
d.text((48,170),'The Math',font=f,fill='#f7f7f7')
d.text((48,260),'Experiment',font=f,fill='#f7f7f7')
d.text((54,386),'The Structure of Discovery',font=ImageFont.truetype(serif,38),fill='#dddddd')
d.text((54,484),'Representation · Information · Intervention · Proof',font=ImageFont.truetype(sans,20),fill='#bcbcbc')
can.save(root/'social-preview-discovery-v3.png',optimize=True)
assert Image.open(root/'social-preview-discovery-v3.png').size==(1200,630)
