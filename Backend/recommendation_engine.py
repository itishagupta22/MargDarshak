import json
from collections import defaultdict


class RecommendationEngine:

    def __init__(
        self,
        tag_map_path="data/career_tag_map.json",
        career_dictionary_path="data/career_dictionary.json"
    ):

        with open(tag_map_path, "r", encoding="utf-8") as f:
            self.tag_map = json.load(f)

        with open(career_dictionary_path, "r", encoding="utf-8") as f:
            self.career_dictionary = json.load(f)

    # -------------------------
    # Step 1: Calculate Scores
    # -------------------------

    def calculate_domain_scores(self, answers):

        scores = defaultdict(float)

        for answer in answers:

            question_id = answer["question_id"]
            selected_option = answer["option"]

            if (
                question_id in self.tag_map
                and selected_option in self.tag_map[question_id]
            ):

                tags = self.tag_map[question_id][selected_option]

                for tag, weight in tags.items():
                    scores[tag] += weight

        return dict(scores)

    # -------------------------
    # Step 2: Match %
    # -------------------------

    def calculate_match_percentages(self, scores):

        total_score = sum(scores.values())

        if total_score == 0:
            return {}

        percentages = {}

        for domain, score in scores.items():

            percentages[domain] = round(
                (score / total_score) * 100,
                2
            )

        return percentages

    # -------------------------
    # Step 3: Top Domains
    # -------------------------

    def get_top_domains(self, percentages):

        ranked = sorted(
            percentages.items(),
            key=lambda x: x[1],
            reverse=True
        )

        primary = ranked[0][0] if len(ranked) > 0 else None
        secondary = ranked[1][0] if len(ranked) > 1 else None
        tertiary = ranked[2][0] if len(ranked) > 2 else None

        return {
            "primary": primary,
            "secondary": secondary,
            "tertiary": tertiary
        }

    # -------------------------
    # Step 4: Get Careers
    # -------------------------

    def get_careers_by_domain(self, domain):

        if domain not in self.career_dictionary:
            return []

        careers = []

        domain_data = self.career_dictionary[domain]

        subdomains = domain_data.get("subdomains", {})

        for _, subdomain_data in subdomains.items():

            for career in subdomain_data.get(
                "careers",
                []
            ):

                careers.append(career)

        return careers

    # -------------------------
    # Step 5: Recommendations
    # -------------------------

    def generate_recommendations(
        self,
        primary,
        secondary,
        tertiary
    ):

        recommendations = []

        recommendations.extend(
            self.get_careers_by_domain(primary)[:5]
        )

        recommendations.extend(
            self.get_careers_by_domain(secondary)[:3]
        )

        recommendations.extend(
            self.get_careers_by_domain(tertiary)[:2]
        )

        return recommendations

    # -------------------------
    # Step 6: Profile Type
    # -------------------------

    def get_profile_type(self, primary_domain):

        profile_mapping = {

            "technology":
                "Analytical Innovator",

            "business":
                "Strategic Leader",

            "medical":
                "Compassionate Healer",

            "law":
                "Justice Advocate",

            "design":
                "Creative Visionary",

            "psychology":
                "People Analyst",

            "education":
                "Knowledge Builder",

            "music":
                "Creative Performer"
        }

        return profile_mapping.get(
            primary_domain,
            "Multi-Potential Learner"
        )

    # -------------------------
    # Main Engine
    # -------------------------

    def run(self, answers):

        scores = self.calculate_domain_scores(
            answers
        )

        percentages = self.calculate_match_percentages(
            scores
        )

        domains = self.get_top_domains(
            percentages
        )

        recommendations = (
            self.generate_recommendations(
                domains["primary"],
                domains["secondary"],
                domains["tertiary"]
            )
        )

        profile_type = self.get_profile_type(
            domains["primary"]
        )

        return {

            "profile_type":
                profile_type,

            "primary_domain":
                domains["primary"],

            "secondary_domain":
                domains["secondary"],

            "tertiary_domain":
                domains["tertiary"],

            "domain_scores":
                scores,

            "match_percentages":
                percentages,

            "recommended_careers":
                recommendations
        }
