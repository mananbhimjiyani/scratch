try:
    from bertopic import BERTopic
except ImportError:
    BERTopic = None

class TopicModeler:
    def __init__(self):
        if BERTopic:
            self.model = BERTopic(language="english")
        else:
            print("[Mock] BERTopic not installed, using mock mode.")
            self.model = None

    def fit_transform(self, docs: list):
        if self.model:
            topics, probs = self.model.fit_transform(docs)
            info = self.model.get_topic_info()
            return topics, info
        else:
            # Mock Output
            print("[Mock] Extracting topics...")
            topics = [0, 1, 1, 0] # Mock topic assignment
            info = {
                0: "brake wear city",
                1: "coolant leak",
                -1: "outlier"
            }
            return topics, info
