#!/bin/bash
mkdir -p public/images

download() {
    local name=$1
    local title=$2
    if [ ! -f "public/images/$name.jpg" ]; then
        echo "Downloading $name..."
        curl -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" -L -s -o "public/images/$name.jpg" "https://commons.wikimedia.org/wiki/Special:FilePath/$title?width=1280"
        sleep 0.5
    fi
}

download "damage-1" "2010_Haiti_Earthquake_%28After%29.jpg"
download "damage-2" "Defense.gov_photo_essay_100118-D-1852B-003.jpg"
download "damage-3" "Defense.gov_photo_essay_100118-D-1852B-004.jpg"
download "damage-4" "Defense.gov_photo_essay_100117-N-6070S-018.jpg"
download "damage-5" "Andrew_Grene_in_Haiti%2C_2009.jpg"

download "rescue-1" "Defense.gov_photo_essay_100117-F-1644L-108.jpg"
download "rescue-2" "Defense.gov_photo_essay_100118-D-1852B-009.jpg"
download "rescue-3" "Defense.gov_photo_essay_100118-D-1852B-012.jpg"
download "rescue-4" "Defense.gov_photo_essay_100118-D-1852B-015.jpg"

download "medical-1" "Defense.gov_photo_essay_100118-D-1852B-001.jpg"
download "medical-2" "A_U.S._Airman_Helps_Put_Ear_Plugs_in_the_Ears_of_an_Infant_in_Port-au-Prince%2C_Haiti.jpg"
download "medical-3" "Defense.gov_photo_essay_100118-D-1852B-022.jpg"
download "medical-4" "Defense.gov_photo_essay_100118-D-1852B-023.jpg"
download "medical-5" "Defense.gov_photo_essay_100118-D-1852B-025.jpg"

download "shelter-1" "A_Haitian_sanitation_crew_works_to_keep_a_temporary_living_area_clean_Feb._22%2C_2010%2C_in_Petionville%2C_Haiti_100222-N-HX866-010.jpg"
download "shelter-2" "Defense.gov_photo_essay_100118-D-1852B-016.jpg"
download "shelter-3" "Defense.gov_photo_essay_100118-D-1852B-017.jpg"
download "shelter-4" "FEMA_-_39702_-_FEMA_Provides_Tents_for_Earthquake_Survivors_in_American_Samoa.jpg"

download "supplies-1" "A_Haitian_woman_carries_supplies_on_her_head_that_were_distributed_in_Petit_Place_Cazeau%2C_Port-au-Prince%2C_Haiti_100223-N-HX866-006.jpg"
download "supplies-2" "Defense.gov_photo_essay_100118-D-1852B-024.jpg"
download "supplies-3" "Defense.gov_photo_essay_100118-D-1852B-026.jpg"
download "supplies-4" "FEMA_-_42807_-_Emergency_water_distribution_in_American_Samoa.jpg"

download "people-1" "A_Haitian_boy_washes_his_hands_before_he_eats_in_Port-au-Prince%2C_Haiti%2C_March_18%2C_2010_100318-N-HX866-006.jpg"
download "people-2" "Defense.gov_photo_essay_100118-D-1852B-027.jpg"
download "people-3" "Defense.gov_photo_essay_100118-D-1852B-029.jpg"
download "people-4" "Defense.gov_photo_essay_100118-D-1852B-030.jpg"

download "reconstruction-1" "Cleanup_of_the_site_of_the_landmark_Hotel_Montana_is_photographed_March_12%2C_2010%2C_in_Port-au-Prince%2C_Haiti%2C_two_months_after_a_7.0-magnitude_earthquake_struck_the_area_100312-N-HX866-001.jpg"
download "reconstruction-2" "Cleanup_of_the_site_of_the_landmark_Hotel_Montana_is_photographed_March_12%2C_2010%2C_in_Port-au-Prince%2C_Haiti%2C_two_months_after_a_7.0-magnitude_earthquake_struck_the_area_100312-N-HX866-002.jpg"
download "reconstruction-3" "Cleanup_of_the_site_of_the_landmark_Hotel_Montana_is_photographed_March_12%2C_2010%2C_in_Port-au-Prince%2C_Haiti%2C_two_months_after_a_7.0-magnitude_earthquake_struck_the_area_100312-N-HX866-003.jpg"

download "hero-1" "2018_Venezuela_earthquake.jpg"
download "hero-2" "Ruins_of_Haiti_National_Palace_-_Port_au_Prince_2012.jpg"
download "volunteers" "Gujarat_Earthquake_Relief_by_RSS_Volunteers.jpg"

