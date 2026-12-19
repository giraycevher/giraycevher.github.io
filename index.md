---
layout: default
title: Giray Cevher Eser
---

TOBB ETÜ Makine Mühendisliği mezunuyum (2026). Kontrol sistemleri, dinamik modelleme ve robotik üzerine çalışıyorum. 12 eklemli iki ayaklı bir robot için ZMP önizlemeli kontrol ve LQR mimarisini ekip arkadaşlarımla geliştirdim ve UMTIK 2026'da sunduk.

[GitHub](https://github.com/giraycevher) · [E-posta](mailto:giraycevhereser@gmail.com)

## Canlı demo: LQR ile ters sarkaç

Aşağıdaki sarkaç tarayıcında gerçek zamanlı bir LQR kontrolcüsüyle dengede tutuluyor. Sarkaca tıklarsan dürtersin, fareyi yatay gezdirirsen araba seni takip eder. Q ve R ağırlıklarını değiştirip kazancın nasıl değiştiğini görebilirsin.

<div style="border:1px solid #dce6f0;border-radius:6px;overflow:hidden;background:#fff">
  <div style="display:flex;justify-content:space-between;padding:6px 10px;border-bottom:1px solid #dce6f0;font-family:monospace;font-size:12px;color:#606c71"><span>cart_pole.lqr</span><span id="durum">u = −K·x</span></div>
  <canvas id="sahne" width="960" height="520" style="display:block;width:100%;height:auto;cursor:crosshair;touch-action:none"></canvas>
  <canvas id="grafik" width="960" height="140" style="display:block;width:100%;height:auto;border-top:1px solid #dce6f0"></canvas>
  <p id="ipucu" style="margin:0;padding:8px 10px;font-size:13px;color:#606c71"></p>
  <div id="ayarlar" style="padding:0 10px 10px;font-family:monospace;font-size:12px;color:#606c71"></div>
</div>
<script src="{{ '/assets/js/sarkac.js' | relative_url }}"></script>

## Projeler

### GO2B: 12 serbestlik dereceli iki ayaklı robot
*Bitirme projesi · TOBB ETÜ Sistem Dinamiği ve Kontrol Laboratuvarı · Eylül 2025'ten beri*

Yürüyüşü çevrimdışı planlayıp dengeyi gerçek zamanda tutan iki aşamalı bir kontrol mimarisi.

- ZMP tabanlı önizlemeli kontrol ile yürüyüş deseni, çevrimiçi LQR ile denge
- Analitik ters kinematik ve DCM (Capture Point) ile itme toparlama: simülasyonda 30 N yanal itmeye dayanıyor
- Fiziksel prototip: Teensy 4.1 (500 Hz LQR döngüsü), seri bus servolar, MPU6050 IMU, FSR ayak tabanları
- Python, MuJoCo · [Kodu gör](https://github.com/giraycevher/12-DoF-Bipedal-Robot)

### Propulse VTVL roket (Teknofest)
*Ocak – Temmuz 2026*

Pnömatik roketin dikey iniş kontrolü: iç döngüde LQR, dış döngüde PID, iniş görevi için model öngörülü kontrol (MPC). Araç simülasyonu MATLAB/Simulink'te. [Kodu gör](https://github.com/giraycevher/VTOL-Pneumatic-Rocket)

### 2 eksenli düzlemsel manipülatör
*STM stajı · 2025*

Lagrange dinamiğiyle modelleme, hesaplanmış tork kontrolü ve S-eğrisi yörünge planlama (MATLAB).

### Drone sürüsü simülasyonu
MuJoCo'da çoklu drone sürüsü. Aynı sürü davranışını kinematik ve tam dinamik modelle koşturup farkı ölçtüm.

### MALE İHA tasarımı
*MAK473 ders projesi*

Orta irtifa, uzun havada kalış İHA'sının kavramsal tasarımı ve aerodinamik analizi (OpenVSP, XFLR5, Flow5).

## Deneyim

| Tarih | Kurum | Ne yaptım |
|---|---|---|
| Eyl – Ara 2026 | MAN Türkiye, HVAC departmanı | HVAC departmanının mühendislik süreçleri |
| Eyl – Ara 2025 | STM | Manipülatör dinamiği, STANAG'a göre tapa testi analizi, İHA uçuş mekaniği |
| Haz – Ağu 2024 | FAF Vana, üretim mühendisliği | Zaman etüdü, AutoCAD'de fabrika yerleşimi; tedarik süresi 2 dk 17 sn kısaldı |
| Nis – May 2024 | Türk Standartları Enstitüsü | Ekipman standartları, uygunluk ve güvenlik testleri |

**Eğitim:** TOBB ETÜ Makine Mühendisliği, 2021 – 2026. Calisto Roket-Uydu Takımı'nda mekanik tasarım ve Ar-Ge; Savunma Sporları ve Kış Sporları kulüplerinde yönetim kurulu.

## Yayın

Ünver, H. Ö., Lotfi, B., Eser, G. C., Ecevit, O. (2026). *Development of Model Predictive Controlled 12-DoF Bipedal Robot: A Two-Phase Control Architecture Tailored for Low-Budget Bipedal Systems.* UMTIK 2026, İstanbul.

## Yetenekler

- **Kontrol:** LQR, PID, MPC, ZMP önizlemeli kontrol, hesaplanmış tork kontrolü
- **Modelleme:** Lagrange dinamiği, ters kinematik, yörünge planlama
- **Araçlar:** MATLAB/Simulink, Python, MuJoCo, AutoCAD, Teensy 4.1
- **Diller:** İngilizce B2 (TOEFL iBT 567), Rusça B1 (TORFL)

## Sertifikalar

- [Modern Robotics, Course 3: Robot Dynamics](sertifikalar/modern-robotics-robot-dynamics.pdf), Northwestern University, Mart 2026
- Python 3 for Robotics, Construct AI, Haziran 2026
- [McKinsey Forward Program](sertifikalar/mckinsey-forward.pdf), McKinsey.org, Temmuz 2024

## İletişim

[giraycevhereser@gmail.com](mailto:giraycevhereser@gmail.com) · [github.com/giraycevher](https://github.com/giraycevher)
