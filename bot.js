let currentLang = "mr";
let isSpeaking = false;
let recognition = null;
let isListening = false;
let speechQueue = [];
let isProcessingQueue = false;

function goQuestion(){
    window.location.href = "question.html";
}

function openMap(){
    // Open both addresses in new tabs
    window.open("https://shorturl.at/NwIF5", "_blank");
    setTimeout(() => {
        window.open("https://shorturl.at/nzEP5", "_blank");
    }, 500);
}

function openWebsite(){
    window.open("https://unitechcec.com/", "_blank");
}

function openWhatsApp(){
    window.open("https://wa.link/9681s6", "_blank");
}

function callPhone(){
    window.location.href = "tel:+919657898382";
}

function toggleLang(){
    const menu = document.getElementById("langMenu");
    if(menu) {
        menu.style.display = menu.style.display === "block" ? "none" : "block";
    }
}

function setLang(lang){
    currentLang = lang;
    const menu = document.getElementById("langMenu");
    if(menu) menu.style.display = "none";
    
    // Update welcome message if on question page
    updateWelcomeMessage();
    
    // Update question buttons text
    updateQuestionButtons();
    
    // Restart mic with new language if it was listening
    if(isListening){
        stopListening();
        setTimeout(() => {
            startVoiceInput();
        }, 500);
    }
}

function updateWelcomeMessage(){
    const chatBox = document.getElementById("chatBox");
    if(!chatBox) return;
    
    let welcomeText = "";
    if(currentLang === "mr"){
        welcomeText = "नमस्कार! मी UNITECH ची AI-पावर्ड स्मार्ट सहाय्यक आहे. कोर्स संदर्भात तुम्ही माझ्याशी थेट बोलू शकता किंवा खाली दिलेल्या प्रश्नांवर क्लिक करून माहिती मिळवू शकता. तुमच्या मदतीसाठी मी इथे आहे!";
    } else if(currentLang === "hi"){
        welcomeText = "नमस्ते! मैं UNITECH की AI-संचालित स्मार्ट सहायक हूं. आप कोर्स के बारे में मुझसे सीधे बात कर सकते हैं या नीचे दिए गए प्रश्नों पर क्लिक करके जानकारी प्राप्त कर सकते हैं. मैं आपकी मदद के लिए यहां हूं!";
    } else {
        welcomeText = "Hello! I am UNITECH's AI-powered smart assistant. You can talk to me directly about courses or click on the questions below to get information. I'm here to help you!";
    }
    chatBox.innerText = welcomeText;
    
    // Speak the welcome message
    speak(welcomeText);
}

function updateQuestionButtons(){
    const questionButtons = document.querySelector('.questionButtons');
    if(!questionButtons) return;
    
    const buttonTexts = {
        mr: [
            "फी किती आहे?",
            "कोर्स किती दिवसांचा?",
            "प्रवेश कसा घ्यावा?",
            "वेळ काय आहे?",
            "नोकरी मिळेल का?",
            "संपर्क माहिती"
        ],
        hi: [
            "फीस कितनी है?",
            "कोर्स कितने दिन का?",
            "प्रवेश कैसे लें?",
            "समय क्या है?",
            "नौकरी मिलेगी?",
            "संपर्क जानकारी"
        ],
        en: [
            "What is the fee?",
            "Course duration?",
            "How to get admission?",
            "What is the timing?",
            "Will I get a job?",
            "Contact information"
        ]
    };
    
    const buttons = questionButtons.querySelectorAll('button');
    const texts = buttonTexts[currentLang];
    
    buttons.forEach((btn, index) => {
        if(texts[index]) btn.innerText = texts[index];
    });
    
    // Update mic instruction text
    const micInstruction = document.getElementById('micInstruction');
    if(micInstruction){
        const instructionTexts = {
            mr: isListening ? "बोलत रहा... (बंद करण्यासाठी टॅप करा)" : "बोलण्यासाठी टॅप करा",
            hi: isListening ? "बोलते रहें... (बंद करने के लिए टैप करें)" : "बोलने के लिए टैप करें",
            en: isListening ? "Listening... (Tap to stop)" : "Tap to speak"
        };
        micInstruction.innerText = instructionTexts[currentLang];
    }
}

/* COURSE SPEAK */
function speakCourse(course){
    let text = "";

    if(currentLang === "mr"){
        if(course === "mscit") text = "एम एस सी आय टी संगणक साक्षरता कोर्स आहे. या कोर्समध्ये तुम्हाला कॉम्प्युटर चालवणे, इंटरनेट वापरणे, ईमेल पाठवणे आणि बेसिक सॉफ्टवेअर शिकवले जाते.";
        if(course === "nursing") text = "नर्सिंग मध्ये रुग्णांची काळजी घेणे शिकवले जाते. हा कोर्स तुम्हाला वैद्यकीय क्षेत्रात करिअर बनवण्यास मदत करतो.";
        if(course === "fashion") text = "फॅशन डिझाईन मध्ये कपडे डिझाईन करणे आणि फॅशन इंडस्ट्री बद्दल शिकता येते. हा एक क्रिएटिव्ह कोर्स आहे.";
        if(course === "fire") text = "फायर अँड सेफ्टी मध्ये अग्निशमन आणि सुरक्षा प्रशिक्षण दिले जाते. हा कोर्स तुम्हाला सुरक्षा क्षेत्रात नोकरी मिळवण्यास मदत करतो.";
    }

    if(currentLang === "hi"){
        if(course === "mscit") text = "एम एस सी आई टी कंप्यूटर साक्षरता कोर्स है. इस कोर्स में आपको कंप्यूटर चलाना, इंटरनेट उपयोग, ईमेल भेजना और बेसिक सॉफ्टवेयर सिखाया जाता है.";
        if(course === "nursing") text = "नर्सिंग में मरीजों की देखभाल सिखाई जाती है. यह कोर्स आपको चिकित्सा क्षेत्र में करियर बनाने में मदद करता है.";
        if(course === "fashion") text = "फैशन डिजाइन में कपड़े डिजाइन करना और फैशन इंडस्ट्री के बारे में सिखाया जाता है. यह एक रचनात्मक कोर्स है.";
        if(course === "fire") text = "फायर एंड सेफ्टी में अग्निशमन और सुरक्षा प्रशिक्षण दिया जाता है. यह कोर्स आपको सुरक्षा क्षेत्र में नौकरी पाने में मदद करता है.";
    }

    if(currentLang === "en"){
        if(course === "mscit") text = "MSCIT is a computer literacy course. In this course, you learn computer operations, internet usage, email sending, and basic software.";
        if(course === "nursing") text = "Nursing teaches patient care and medical assistance. This course helps you build a career in the healthcare field.";
        if(course === "fashion") text = "Fashion designing teaches clothes design and fashion industry knowledge. This is a creative course.";
        if(course === "fire") text = "Fire and safety provides firefighting and protection training. This course helps you get jobs in the safety sector.";
    }

    if(text) speak(text);
}

function speak(text){
    // Stop any ongoing speech
    if(isSpeaking){
        speechSynthesis.cancel();
    }

    const avatar = document.getElementById("avatar");

    // Function to actually speak
    const doSpeak = () => {
        // Get all available voices
        const voices = speechSynthesis.getVoices();
        
        console.log("Available voices:", voices.length);
        
        // Check if voices are available for the language
        let hasVoiceForLang = false;
        if(currentLang === "mr") {
            hasVoiceForLang = voices.some(v => v.lang.includes('mr') || v.lang.includes('hi'));
        } else if(currentLang === "hi") {
            hasVoiceForLang = voices.some(v => v.lang.includes('hi') || v.lang.includes('mr'));
        } else {
            hasVoiceForLang = voices.some(v => v.lang.includes('en'));
        }
        
        // If no voice available for Marathi/Hindi, show message and don't speak
        if(!hasVoiceForLang && (currentLang === "mr" || currentLang === "hi")) {
            console.log("No voice available for", currentLang);
            if(avatar) avatar.src = "eraAiFace.png";
            return; // Just show text, don't speak
        }

        const speech = new SpeechSynthesisUtterance(text);

        // Set language
        if(currentLang === "mr") {
            speech.lang = "mr-IN";
        } else if(currentLang === "hi") {
            speech.lang = "hi-IN";
        } else {
            speech.lang = "en-US";
        }

        speech.rate = 1.0;
        speech.pitch = 1.0;
        speech.volume = 1;

        // Try to select appropriate voice
        let selectedVoice = null;
        
        if(currentLang === "mr") {
            // Try Marathi first, then Hindi as fallback
            selectedVoice = voices.find(v => v.lang.includes('mr-IN'));
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('hi-IN'));
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('mr'));
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('hi'));
        } else if(currentLang === "hi") {
            // Try Hindi first
            selectedVoice = voices.find(v => v.lang.includes('hi-IN'));
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('hi'));
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('mr'));
        } else {
            // English - FORCE female voice with higher priority
            // Try common female voice names first
            selectedVoice = voices.find(v => v.lang.includes('en') && v.name.includes('Zira'));
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('en') && v.name.includes('Samantha'));
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('en') && v.name.includes('Karen'));
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('en') && v.name.includes('Victoria'));
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('en') && v.name.includes('female'));
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('en') && v.name.includes('Female'));
            
            // Avoid male voices
            if(!selectedVoice) {
                selectedVoice = voices.find(v => v.lang.includes('en-US') && 
                    !v.name.includes('David') && !v.name.includes('Male') && !v.name.includes('male'));
            }
            
            // Last resort
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('en-US'));
            if(!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('en'));
        }
        
        if(selectedVoice) {
            speech.voice = selectedVoice;
            console.log("Using voice:", selectedVoice.name, "for language:", currentLang);
        } else {
            console.log("No suitable voice found for", currentLang);
        }

        if(avatar) avatar.src = "eraWithoutTalk.gif";
        isSpeaking = true;

        speech.onend = () => {
            if(avatar) avatar.src = "eraAiFace.png";
            isSpeaking = false;
            // Process next in queue
            processNextInQueue();
        };

        speech.onerror = (event) => {
            console.error("Speech synthesis error:", event.error);
            if(avatar) avatar.src = "eraAiFace.png";
            isSpeaking = false;
            // Process next in queue
            processNextInQueue();
        };

        // Speak
        speechSynthesis.speak(speech);
    };

    // Check if voices are loaded
    const voices = speechSynthesis.getVoices();
    if(voices.length === 0) {
        console.log("Waiting for voices to load...");
        // Wait for voices to load
        speechSynthesis.addEventListener('voiceschanged', doSpeak, { once: true });
        // Also try after a delay as fallback
        setTimeout(doSpeak, 500);
    } else {
        doSpeak();
    }
}

function addToSpeechQueue(text){
    speechQueue.push(text);
    if(!isProcessingQueue){
        processNextInQueue();
    }
}

function processNextInQueue(){
    if(speechQueue.length === 0){
        isProcessingQueue = false;
        return;
    }
    
    isProcessingQueue = true;
    const nextText = speechQueue.shift();
    speak(nextText);
}

function stopSpeaking(){
    speechSynthesis.cancel();
    speechQueue = [];
    isProcessingQueue = false;
    isSpeaking = false;
    const avatar = document.getElementById("avatar");
    if(avatar) avatar.src = "eraAiFace.png";
}

/* CONTINUOUS VOICE INPUT */
function startVoiceInput(){
    
    if(!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)){
        let alertMsg = currentLang === "mr" ? "आवाज ओळख या ब्राउझरमध्ये समर्थित नाही. कृपया Chrome वापरा." :
                       currentLang === "hi" ? "वॉयस रिकग्निशन इस ब्राउज़र में समर्थित नहीं है. कृपया Chrome उपयोग करें." :
                       "Voice recognition not supported in this browser. Please use Chrome.";
        alert(alertMsg);
        return;
    }

    const micBtn = document.getElementById("micBtn");
    
    // Toggle listening on/off
    if(isListening){
        stopListening();
        return;
    }
    
    // Start continuous listening
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();

    // Set language based on current selection
    if(currentLang === "mr") {
        recognition.lang = "mr-IN";
    } else if(currentLang === "hi") {
        recognition.lang = "hi-IN";
    } else {
        recognition.lang = "en-US";
    }

    recognition.continuous = true;  // Keep listening
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;  // Get multiple alternatives

    if(micBtn) {
        micBtn.innerText = "🔴";
        micBtn.style.background = "rgba(255, 0, 0, 0.3)";
        micBtn.style.animation = "pulse 1.5s infinite";
    }

    isListening = true;
    
    try {
        recognition.start();
        console.log("Listening started in", currentLang, "language");
    } catch(e) {
        console.error("Could not start recognition:", e);
        stopListening();
        return;
    }
    
    // Update instruction text
    const micInstruction = document.getElementById('micInstruction');
    if(micInstruction){
        const instructionTexts = {
            mr: "बोलत रहा... (बंद करण्यासाठी टॅप करा)",
            hi: "बोलते रहें... (बंद करने के लिए टैप करें)",
            en: "Listening... (Tap to stop)"
        };
        micInstruction.innerText = instructionTexts[currentLang];
    }

    recognition.onresult = function(event){
        const last = event.results.length - 1;
        const transcript = event.results[last][0].transcript.toLowerCase();
        const confidence = event.results[last][0].confidence;
        
        console.log("Voice input:", transcript, "Confidence:", confidence, "Language:", currentLang);
        
        // Only process if confidence is reasonable
        if(confidence > 0.3 || true) {  // Accept all for now
            handleVoiceCommand(transcript);
        }
    };

    recognition.onend = function(){
        console.log("Recognition ended");
        // Auto-restart if still supposed to be listening
        if(isListening){
            console.log("Auto-restarting recognition...");
            setTimeout(() => {
                try {
                    recognition.start();
                } catch(e) {
                    console.log("Recognition restart error:", e);
                    // If restart fails, stop listening
                    stopListening();
                }
            }, 100);
        }
    };

    recognition.onerror = function(event){
        console.error("Speech recognition error:", event.error);
        
        if(event.error === 'no-speech'){
            // Continue listening even if no speech detected
            console.log("No speech detected, continuing...");
        } else if(event.error === 'audio-capture'){
            alert(currentLang === "mr" ? "माइक्रोफोन उपलब्ध नाही. कृपया परवानगी द्या." :
                  currentLang === "hi" ? "माइक्रोफोन उपलब्ध नहीं. कृपया अनुमति दें." :
                  "Microphone not available. Please allow permission.");
            stopListening();
        } else if(event.error === 'not-allowed'){
            alert(currentLang === "mr" ? "माइक्रोफोन परवानगी नाकारली. कृपया ब्राउझर सेटिंग्जमध्ये परवानगी द्या." :
                  currentLang === "hi" ? "माइक्रोफोन अनुमति अस्वीकार की गई. कृपया ब्राउज़र सेटिंग्स में अनुमति दें." :
                  "Microphone permission denied. Please allow in browser settings.");
            stopListening();
        } else if(event.error === 'aborted' || event.error === 'network'){
            // Try to restart
            console.log("Network/abort error, will retry...");
        } else {
            // For other errors, stop listening
            console.log("Stopping due to error:", event.error);
            stopListening();
        }
    };
}

function stopListening(){
    isListening = false;
    if(recognition){
        recognition.stop();
        recognition = null;
    }
    
    const micBtn = document.getElementById("micBtn");
    if(micBtn) {
        micBtn.innerText = "🎤";
        micBtn.style.background = "rgba(255, 255, 255, 0.2)";
        micBtn.style.animation = "none";
    }
    
    // Update instruction text
    const micInstruction = document.getElementById('micInstruction');
    if(micInstruction){
        const instructionTexts = {
            mr: "बोलण्यासाठी टॅप करा",
            hi: "बोलने के लिए टैप करें",
            en: "Tap to speak"
        };
        micInstruction.innerText = instructionTexts[currentLang];
    }
    
    console.log("Listening stopped");
}

function handleVoiceCommand(command){
    
    // Normalize command for better matching
    command = command.toLowerCase().trim();
    
    console.log("Processing command:", command, "in language:", currentLang);
    
    // Add user's voice message to chat
    const chatMessages = document.getElementById('chatMessages');
    if(chatMessages){
        addUserMessage(command);
    }
    
    // Process the command
    setTimeout(() => {
        handleUserMessage(command);
    }, 500);
}

// Advanced Question Answering System
function answerQuestion(question){
    let response = "";
    
    // Knowledge base for different topics
    const knowledgeBase = {
        // Course related questions
        "किती दिवस": {
            mr: "एमएससीआयटी कोर्स ३ महिन्यांचा आहे. नर्सिंग २ वर्षांचा आहे. फॅशन डिझाईन ६ महिन्यांचा आहे.",
            hi: "एमएससीआईटी कोर्स ३ महीने का है. नर्सिंग २ साल का है. फैशन डिजाइन ६ महीने का है.",
            en: "MSCIT course is 3 months. Nursing is 2 years. Fashion Design is 6 months."
        },
        "फी": {
            mr: "एमएससीआयटी फी ४००० रुपये आहे. नर्सिंग फी ५०००० रुपये आहे. फॅशन डिझाईन फी १५००० रुपये आहे.",
            hi: "एमएससीआईटी फीस ४००० रुपये है. नर्सिंग फीस ५०००० रुपये है. फैशन डिजाइन फीस १५००० रुपये है.",
            en: "MSCIT fee is 4000 rupees. Nursing fee is 50000 rupees. Fashion Design fee is 15000 rupees."
        },
        "शिकवणी": {
            mr: "आम्ही सर्व कोर्स मराठी, हिंदी आणि इंग्रजी मध्ये शिकवतो. अनुभवी शिक्षक आहेत.",
            hi: "हम सभी कोर्स मराठी, हिंदी और अंग्रेजी में पढ़ाते हैं. अनुभवी शिक्षक हैं.",
            en: "We teach all courses in Marathi, Hindi and English. Experienced teachers available."
        },
        "प्रवेश": {
            mr: "प्रवेशासाठी १०वी पास असणे आवश्यक आहे. आधार कार्ड आणि फोटो आणा.",
            hi: "प्रवेश के लिए १०वीं पास होना जरूरी है. आधार कार्ड और फोटो लाएं.",
            en: "For admission, 10th pass is required. Bring Aadhar card and photo."
        },
        "वेळ": {
            mr: "सकाळी ९ ते १२ आणि दुपारी २ ते ५ वाजेपर्यंत क्लास आहेत. रविवार सुट्टी.",
            hi: "सुबह ९ से १२ और दोपहर २ से ५ बजे तक क्लास हैं. रविवार छुट्टी.",
            en: "Classes from 9 AM to 12 PM and 2 PM to 5 PM. Sunday holiday."
        },
        "नोकरी": {
            mr: "आम्ही प्लेसमेंट मदत देतो. एमएससीआयटी नंतर डेटा एंट्री, नर्सिंग नंतर हॉस्पिटल जॉब मिळतो.",
            hi: "हम प्लेसमेंट मदद देते हैं. एमएससीआईटी के बाद डेटा एंट्री, नर्सिंग के बाद हॉस्पिटल जॉब मिलता है.",
            en: "We provide placement assistance. After MSCIT get data entry jobs, after Nursing get hospital jobs."
        },
        "पत्ता": {
            mr: "आमचे दोन केंद्र आहेत. पहिला केंद्र: https://shorturl.at/NwIF5 आणि दुसरा केंद्र: https://shorturl.at/nzEP5. केंद्र शोधा बटण दाबा किंवा 📍 आयकॉन दाबा.",
            hi: "हमारे दो केंद्र हैं. पहला केंद्र: https://shorturl.at/NwIF5 और दूसरा केंद्र: https://shorturl.at/nzEP5. केंद्र शोधा बटन दबाएं या 📍 आइकन दबाएं.",
            en: "We have two centers. First center: https://shorturl.at/NwIF5 and second center: https://shorturl.at/nzEP5. Press Find Center button or 📍 icon."
        },
        "संपर्क": {
            mr: "आमचा संपर्क क्रमांक +91 96578 98382 आहे. ईमेल: founitechcec10@gmail.com. WhatsApp साठी 💬 बटण दाबा. वेबसाइट: unitechcec.com",
            hi: "हमारा संपर्क नंबर +91 96578 98382 है. ईमेल: founitechcec10@gmail.com. WhatsApp के लिए 💬 बटन दबाएं. वेबसाइट: unitechcec.com",
            en: "Our contact number is +91 96578 98382. Email: founitechcec10@gmail.com. Press 💬 button for WhatsApp. Website: unitechcec.com"
        },
        "कोर्स": {
            mr: "आमच्याकडे एमएससीआयटी, नर्सिंग, फॅशन डिझाईन आणि फायर सेफ्टी कोर्स आहेत.",
            hi: "हमारे पास एमएससीआईटी, नर्सिंग, फैशन डिजाइन और फायर सेफ्टी कोर्स हैं.",
            en: "We have MSCIT, Nursing, Fashion Design and Fire Safety courses."
        },
        "सर्टिफिकेट": {
            mr: "सर्व कोर्स पूर्ण केल्यावर सरकारी मान्यताप्राप्त सर्टिफिकेट मिळते.",
            hi: "सभी कोर्स पूरे करने पर सरकारी मान्यता प्राप्त सर्टिफिकेट मिलता है.",
            en: "Government recognized certificate provided after course completion."
        }
    };
    
    // Check which topic matches the question
    let matched = false;
    for(let keyword in knowledgeBase){
        if(question.includes(keyword) || 
           question.includes(keyword.replace(/ी/g, "i")) || 
           question.includes(keyword.replace(/े/g, "e"))){
            response = knowledgeBase[keyword][currentLang];
            matched = true;
            break;
        }
    }
    
    // Additional keyword matching for common questions
    if(!matched){
        if(question.includes("duration") || question.includes("कालावधी") || question.includes("अवधि")){
            response = knowledgeBase["किती दिवस"][currentLang];
        }
        else if(question.includes("fees") || question.includes("फीस") || question.includes("खर्च") || question.includes("cost")){
            response = knowledgeBase["फी"][currentLang];
        }
        else if(question.includes("admission") || question.includes("अॅडमिशन") || question.includes("एडमिशन")){
            response = knowledgeBase["प्रवेश"][currentLang];
        }
        else if(question.includes("timing") || question.includes("time") || question.includes("समय")){
            response = knowledgeBase["वेळ"][currentLang];
        }
        else if(question.includes("job") || question.includes("placement") || question.includes("रोजगार")){
            response = knowledgeBase["नोकरी"][currentLang];
        }
        else if(question.includes("location") || question.includes("address") || question.includes("ठिकाण") || question.includes("कुठे")){
            response = knowledgeBase["पत्ता"][currentLang];
        }
        else if(question.includes("contact") || question.includes("phone") || question.includes("number") || question.includes("फोन")){
            response = knowledgeBase["संपर्क"][currentLang];
        }
        else if(question.includes("certificate") || question.includes("सर्टिफिकेट") || question.includes("प्रमाणपत्र")){
            response = knowledgeBase["सर्टिफिकेट"][currentLang];
        }
        else if(question.includes("available") || question.includes("कोणते") || question.includes("किती")){
            response = knowledgeBase["कोर्स"][currentLang];
        }
        else {
            // Default response when no match found
            response = currentLang === "mr" ? "मला तुमचा प्रश्न समजला. कृपया कोर्स, फी, प्रवेश, वेळ, नोकरी किंवा संपर्क बद्दल विचारा." :
                       currentLang === "hi" ? "मुझे आपका सवाल समझ आया. कृपया कोर्स, फीस, प्रवेश, समय, नौकरी या संपर्क के बारे में पूछें." :
                       "I understood your question. Please ask about courses, fees, admission, timing, jobs or contact.";
        }
    }
    
    addBotMessage(response);
}

// Quick question button handler
function askQuestion(type){
    const questions = {
        fees: {
            mr: "फी",
            hi: "फीस",
            en: "fees"
        },
        duration: {
            mr: "किती दिवस",
            hi: "अवधि",
            en: "duration"
        },
        admission: {
            mr: "प्रवेश",
            hi: "प्रवेश",
            en: "admission"
        },
        timing: {
            mr: "वेळ",
            hi: "समय",
            en: "timing"
        },
        job: {
            mr: "नोकरी",
            hi: "नौकरी",
            en: "job"
        },
        contact: {
            mr: "संपर्क",
            hi: "संपर्क",
            en: "contact"
        }
    };
    
    if(questions[type]){
        answerQuestion(questions[type][currentLang]);
    }
}

// Close language menu when clicking outside
document.addEventListener('click', function(event){
    const langWrap = document.querySelector('.langWrap');
    const langMenu = document.getElementById('langMenu');
    
    if(langWrap && langMenu && !langWrap.contains(event.target)){
        langMenu.style.display = 'none';
    }
});

/* =========================
   CHAT FUNCTIONALITY
========================= */
let currentCategory = null;

function addUserMessage(text){
    const chatMessages = document.getElementById('chatMessages');
    if(!chatMessages) return;
    
    const userMsg = document.createElement('div');
    userMsg.className = 'userMessage';
    userMsg.innerHTML = `<div class="messageContent">${text}</div>`;
    chatMessages.appendChild(userMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addBotMessage(text){
    const chatMessages = document.getElementById('chatMessages');
    if(!chatMessages) return;
    
    const botMsg = document.createElement('div');
    botMsg.className = 'botMessage';
    
    // Create unique ID for this message
    const msgId = 'msg_' + Date.now();
    
    const playBtnText = {
        mr: "▶ Play",
        hi: "▶ Play",
        en: "▶ Play"
    };
    
    const stopBtnText = {
        mr: "⏹ Stop",
        hi: "⏹ Stop",
        en: "⏹ Stop"
    };
    
    botMsg.innerHTML = `
        <div class="messageContent">
            ${text}
            <div class="messageControls">
                <button class="playBtn" onclick="playMessage('${msgId}')" title="Play message">${playBtnText[currentLang]}</button>
                <button class="stopBtn" onclick="stopSpeaking()" title="Stop speaking">${stopBtnText[currentLang]}</button>
            </div>
        </div>
    `;
    
    // Store the text for playback
    botMsg.setAttribute('data-text', text);
    botMsg.setAttribute('id', msgId);
    
    chatMessages.appendChild(botMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function playMessage(msgId){
    const msgElement = document.getElementById(msgId);
    if(!msgElement) return;
    
    const text = msgElement.getAttribute('data-text');
    if(text){
        // Clear queue and speak only this message
        speechQueue = [];
        isProcessingQueue = false;
        speak(text);
    }
}

function sendMessage(){
    const input = document.getElementById('userInput');
    if(!input) return;
    
    const message = input.value.trim();
    if(!message) return;
    
    // Add user message
    addUserMessage(message);
    input.value = '';
    
    // Process message
    setTimeout(() => {
        handleUserMessage(message);
    }, 500);
}

function handleKeyPress(event){
    if(event.key === 'Enter'){
        sendMessage();
    }
}

function handleUserMessage(message){
    const lowerMsg = message.toLowerCase();
    
    // Check for stop command
    if(lowerMsg.includes('stop') || lowerMsg.includes('थांब') || lowerMsg.includes('रोक')){
        stopSpeaking();
        const stopMsg = {
            mr: "ठीक आहे, मी थांबलो.",
            hi: "ठीक है, मैं रुक गई.",
            en: "Okay, I stopped."
        };
        addBotMessage(stopMsg[currentLang]);
        return;
    }
    
    // Check for greetings
    if(lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('नमस्कार') || 
       lowerMsg.includes('नमस्ते') || lowerMsg.includes('हॅलो') || lowerMsg.includes('हेलो')){
        const greetingText = {
            mr: "नमस्कार! मी तुमची कशी मदत करू शकते? कृपया कोर्स निवडा किंवा प्रश्न विचारा.",
            hi: "नमस्ते! मैं आपकी कैसे मदद कर सकती हूं? कृपया कोर्स चुनें या सवाल पूछें.",
            en: "Hello! How can I help you? Please select a course or ask a question."
        };
        addBotMessage(greetingText[currentLang]);
        addToSpeechQueue(greetingText[currentLang]);
        showCourseCategories();
        return;
    }
    
    // Check for course keywords
    if(lowerMsg.includes('course') || lowerMsg.includes('कोर्स') || lowerMsg.includes('कोणते')){
        showCourseCategories();
        return;
    }
    
    // Check for specific course mentions - EXPANDED
    if(lowerMsg.includes('computer') || lowerMsg.includes('संगणक') || lowerMsg.includes('कंप्यूटर') || 
       lowerMsg.includes('tally') || lowerMsg.includes('excel') || lowerMsg.includes('mscit') ||
       lowerMsg.includes('unitech') || lowerMsg.includes('युनिटेक') || lowerMsg.includes('programming') ||
       lowerMsg.includes('data entry') || lowerMsg.includes('डेटा एंट्री') || lowerMsg.includes('accounting') ||
       lowerMsg.includes('autocad') || lowerMsg.includes('dtp') || lowerMsg.includes('video editing')){
        showComputerFundamentals();
        return;
    }
    
    if(lowerMsg.includes('nursing') || lowerMsg.includes('नर्सिंग') || lowerMsg.includes('medical') ||
       lowerMsg.includes('asg') || lowerMsg.includes('dmlt') || lowerMsg.includes('x-ray') ||
       lowerMsg.includes('physiotherapy') || lowerMsg.includes('operation theatre') || 
       lowerMsg.includes('ऑपरेशन थिएटर') || lowerMsg.includes('फिजिओथेरपी')){
        showNursingCourses();
        return;
    }
    
    if(lowerMsg.includes('fashion') || lowerMsg.includes('फॅशन') || lowerMsg.includes('फैशन') || 
       lowerMsg.includes('beauty') || lowerMsg.includes('mehendi') || lowerMsg.includes('reesha') ||
       lowerMsg.includes('रीशा') || lowerMsg.includes('tailoring') || lowerMsg.includes('शिलाई') ||
       lowerMsg.includes('embroidery') || lowerMsg.includes('blouse') || lowerMsg.includes('dress making') ||
       lowerMsg.includes('aari work') || lowerMsg.includes('beauty parlour')){
        showFashionCourses();
        return;
    }
    
    if(lowerMsg.includes('fire') || lowerMsg.includes('safety') || lowerMsg.includes('फायर') || 
       lowerMsg.includes('सुरक्षा') || lowerMsg.includes('सेफ्टी') || lowerMsg.includes('industrial') ||
       lowerMsg.includes('safety officer') || lowerMsg.includes('अग्निशमन')){
        showFireSafetyCourses();
        return;
    }
    
    // Otherwise use the existing answer system
    answerQuestion(message);
}

function showCourseCategories(){
    const categoryText = {
        mr: "कृपया खालील श्रेणीतून एक निवडा:",
        hi: "कृपया नीचे दी गई श्रेणी में से एक चुनें:",
        en: "Please select one from the categories below:"
    };
    
    addBotMessage(categoryText[currentLang]);
    
    setTimeout(() => {
        const categoryMsg = document.createElement('div');
        categoryMsg.className = 'botMessage';
        
        const msgId = 'msg_' + Date.now();
        const buttonText = categoryText[currentLang];
        
        const playBtnText = {
            mr: "▶ Play",
            hi: "▶ Play",
            en: "▶ Play"
        };
        
        categoryMsg.innerHTML = `
            <div class="messageContent">
                <div class="courseCategoryButtons">
                    <button onclick="showComputerFundamentals()">💻 Unitech Computer Edu</button>
                    <button onclick="showNursingCourses()">🏥 ASG Nursing Inst.</button>
                    <button onclick="showFashionCourses()">👗 Reesha Fashion Design</button>
                    <button onclick="showFireSafetyCourses()">🔥 Fire & Safety Eng.</button>
                </div>
                <button class="playBtn" onclick="playMessage('${msgId}')" title="Play message">${playBtnText[currentLang]}</button>
            </div>
        `;
        
        categoryMsg.setAttribute('data-text', buttonText);
        categoryMsg.setAttribute('id', msgId);
        
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.appendChild(categoryMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 300);
}

function showComputerFundamentals(){
    const courses = {
        mr: `💻 Unitech Computer Education - सर्व कोर्स:

🖥️ Computer Fundamentals
• MS-CIT
• Information Technology (IT)
• Data Entry & Data Management

📊 Accounting
• Basic Tally Prime
• Advance Tally Prime with GST
• Tally Pro
• Advance Excel

🧠 Advanced & Technology
• Programming
• AI-ML
• IoT
• AutoCAD
• DTP
• Video Editing
• Social Media Marketing`,
        hi: `💻 Unitech Computer Education - सभी कोर्स:

🖥️ Computer Fundamentals
• MS-CIT
• Information Technology (IT)
• Data Entry & Data Management

📊 Accounting
• Basic Tally Prime
• Advance Tally Prime with GST
• Tally Pro
• Advance Excel

🧠 Advanced & Technology
• Programming
• AI-ML
• IoT
• AutoCAD
• DTP
• Video Editing
• Social Media Marketing`,
        en: `💻 Unitech Computer Education - All Courses:

🖥️ Computer Fundamentals
• MS-CIT
• Information Technology (IT)
• Data Entry & Data Management

📊 Accounting
• Basic Tally Prime
• Advance Tally Prime with GST
• Tally Pro
• Advance Excel

🧠 Advanced & Technology
• Programming
• AI-ML
• IoT
• AutoCAD
• DTP
• Video Editing
• Social Media Marketing`
    };
    
    addBotMessage(courses[currentLang]);
    // Start speaking immediately
    setTimeout(() => {
        speak(courses[currentLang]);
    }, 300);
}

function showNursingCourses(){
    const courses = {
        mr: `🏥 ASG Nursing Institute - सर्व कोर्स:

🧪 Medical Techno Courses 📚
• Nursing Assistant Course
• Operation Theatre Technician
• X-Ray Technician
• Physiotherapy Technician
• DMLT (Medical Lab Technician)`,
        hi: `🏥 ASG Nursing Institute - सभी कोर्स:

🧪 Medical Techno Courses 📚
• Nursing Assistant Course
• Operation Theatre Technician
• X-Ray Technician
• Physiotherapy Technician
• DMLT (Medical Lab Technician)`,
        en: `🏥 ASG Nursing Institute - All Courses:

🧪 Medical Techno Courses 📚
• Nursing Assistant Course
• Operation Theatre Technician
• X-Ray Technician
• Physiotherapy Technician
• DMLT (Medical Lab Technician)`
    };
    
    addBotMessage(courses[currentLang]);
    // Start speaking immediately
    setTimeout(() => {
        speak(courses[currentLang]);
    }, 300);
    
    setTimeout(() => {
        const thankYouMsg = {
            mr: "धन्यवाद! आम्ही तुमची आवड जतन केली आहे.",
            hi: "धन्यवाद! हमने आपकी रुचि सहेज ली है.",
            en: "Thank you! We have saved your interest."
        };
        addBotMessage(thankYouMsg[currentLang]);
    }, 1000);
    
    setTimeout(() => {
        const contactMsg = {
            mr: "दरम्यान, तुम्हाला काही प्रश्न असल्यास कृपया खालील नंबरवर संपर्क साधा - +919657898382",
            hi: "इस बीच, यदि आपके कोई प्रश्न हैं तो कृपया नीचे दिए गए नंबर पर संपर्क करें - +919657898382",
            en: "In the mean time, if you have any queries please contact below number - +919657898382"
        };
        addBotMessage(contactMsg[currentLang]);
    }, 2500);
}

function showFashionCourses(){
    const courses = {
        mr: `👗 Reesha Fashion Design - सर्व कोर्स:

👗 Fashion Designing Courses 📚
• Fashion Designing (Adv. Diploma)
• Aari Work
• Fashion Illustration
• Hand Embroidery
• Sketch Designing

💄 Beauty & Art
• Beauty Parlour
• Mehendi Designing

✂️ Basic Tailoring
• Blouse Making
• Dress Making`,
        hi: `👗 Reesha Fashion Design - सभी कोर्स:

👗 Fashion Designing Courses 📚
• Fashion Designing (Adv. Diploma)
• Aari Work
• Fashion Illustration
• Hand Embroidery
• Sketch Designing

💄 Beauty & Art
• Beauty Parlour
• Mehendi Designing

✂️ Basic Tailoring
• Blouse Making
• Dress Making`,
        en: `👗 Reesha Fashion Design - All Courses:

👗 Fashion Designing Courses 📚
• Fashion Designing (Adv. Diploma)
• Aari Work
• Fashion Illustration
• Hand Embroidery
• Sketch Designing

💄 Beauty & Art
• Beauty Parlour
• Mehendi Designing

✂️ Basic Tailoring
• Blouse Making
• Dress Making`
    };
    
    addBotMessage(courses[currentLang]);
    // Start speaking immediately
    setTimeout(() => {
        speak(courses[currentLang]);
    }, 300);
}

function showFireSafetyCourses(){
    const courses = {
        mr: `🔥 National Institute of Fire & Safety Engineering - सर्व कोर्स:

🔥 Courses:
• Fire & Safety Engineering
• Industrial Safety
• Safety Officer Course
• English Communication & Soft Skills`,
        hi: `🔥 National Institute of Fire & Safety Engineering - सभी कोर्स:

🔥 Courses:
• Fire & Safety Engineering
• Industrial Safety
• Safety Officer Course
• English Communication & Soft Skills`,
        en: `🔥 National Institute of Fire & Safety Engineering - All Courses:

🔥 Courses:
• Fire & Safety Engineering
• Industrial Safety
• Safety Officer Course
• English Communication & Soft Skills`
    };
    
    addBotMessage(courses[currentLang]);
    // Start speaking immediately
    setTimeout(() => {
        speak(courses[currentLang]);
    }, 300);
    
    setTimeout(() => {
        const thankYouMsg = {
            mr: "धन्यवाद! आम्ही तुमची आवड जतन केली आहे.",
            hi: "धन्यवाद! हमने आपकी रुचि सहेज ली है.",
            en: "Thank you! We have saved your interest."
        };
        addBotMessage(thankYouMsg[currentLang]);
    }, 1000);
    
    setTimeout(() => {
        const contactMsg = {
            mr: "दरम्यान, तुम्हाला काही प्रश्न असल्यास कृपया खालील नंबरवर संपर्क साधा - +919657898382",
            hi: "इस बीच, यदि आपके कोई प्रश्न हैं तो कृपया नीचे दिए गए नंबर पर संपर्क करें - +919657898382",
            en: "In the mean time, if you have any queries please contact below number - +919657898382"
        };
        addBotMessage(contactMsg[currentLang]);
    }, 2500);
}

/* =========================
   PAGE LOAD
========================= */
window.addEventListener('DOMContentLoaded', function(){
    const chatMessages = document.getElementById('chatMessages');
    if(chatMessages){
        let welcomeText = "";
        if(currentLang === "mr"){
            welcomeText = "नमस्कार! मी UNITECH ची AI-पावर्ड स्मार्ट सहाय्यक आहे. कोर्स संदर्भात तुम्ही माझ्याशी थेट बोलू शकता किंवा खाली दिलेल्या प्रश्नांवर क्लिक करून माहिती मिळवू शकता. तुमच्या मदतीसाठी मी इथे आहे!";
        } else if(currentLang === "hi"){
            welcomeText = "नमस्ते! मैं UNITECH की AI-संचालित स्मार्ट सहायक हूं. आप कोर्स के बारे में मुझसे सीधे बात कर सकते हैं या नीचे दिए गए प्रश्नों पर क्लिक करके जानकारी प्राप्त कर सकते हैं. मैं आपकी मदद के लिए यहां हूं!";
        } else {
            welcomeText = "Hello! I am UNITECH's AI-powered smart assistant. You can talk to me directly about courses or click on the questions below to get information. I'm here to help you!";
        }
        
        addBotMessage(welcomeText);
        
        // Start speaking immediately
        setTimeout(() => {
            addToSpeechQueue(welcomeText);
        }, 500);
        
        // Show course categories after welcome
        setTimeout(() => {
            showCourseCategories();
        }, 1000);
    }
});