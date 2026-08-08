const DATEIEN = ["index.html", "style.css", "app.js"]
const CACHE_NAME = "auftragstracker-v5"

self.addEventListener("install", function(event){
    event.waitUntil(
        caches.open("CACHE_NAME").then(function(cache){
            return cache.addAll(DATEIEN)


        })
    )
})

self.addEventListener("fetch", function(event){

    if (event.request.url.includes("firestore.googleapis.com")){
        return;   // Firestore-Anfragen unangetastet durchlassen, NICHT abfangen
}
    
    event.respondWith(
        caches.match(event.request).then(function(antwort){
            return antwort || fetch(event.request)

        })
    )
})