CONSENT CAMERA SHARE — SETUP

Yeh starter project hai. Isse chalane ke liye Node.js hosting/server aur HTTPS domain chahiye.
Sirf HTML file WhatsApp se bhejne se live video relay nahi hoti; WebRTC signaling server zaroori hai.

DEPLOY:
1. Project ko GitHub par upload karein.
2. Render, Railway ya kisi Node.js hosting par new web service banayein.
3. Build command: npm install
4. Start command: npm start
5. Hosting ka HTTPS URL kholen.
6. "Create camera links" dabayein.
7. Camera link us phone ko bhejein jiska camera share karna hai.
8. Viewer link apne phone par kholen.
9. Camera phone par owner "I agree — camera start karein" dabaye aur Android permission Allow kare.
10. Viewer phone par "Connect to camera" dabayein.

IMPORTANT:
- Camera phone par link kholna, button dabana aur permission Allow karna zaroori hai.
- Camera sharing ke dauran camera page khula rehna chahiye; Android/browser background mein stream rok sakta hai.
- HTTPS zaroori hai. Localhost ke alawa insecure HTTP par camera kaam nahi karega.
- Yeh demo ek viewer ke liye hai. Internet/network ke kuch cases mein TURN server configure karna pad sakta hai.
- Session link private rakhein. Camera owner kabhi bhi page band karke sharing rok sakta hai.
- Yeh hidden/stealth camera tool nahi hai; camera owner ko sharing ka pata hota hai.
