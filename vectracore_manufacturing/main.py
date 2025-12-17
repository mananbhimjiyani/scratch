from data_ingestion import DailyServiceNoteIngestor
from text_cleaning import TextCleaner
from bertopic_model import TopicModeler
from neo4j_graph import KnowledgeGraph
from rca_engine import RootCauseAnalyzer
from capa_generator import CAPAGenerator
from approval_workflow import ApprovalWorkflow
from model_deployer import ModelDeployer

def run_manufacturing_pipeline():
    print("=== Starting Commercial Vehicle Manufacturing Insights Pipeline ===")
    
    # 1. Ingestion
    ingestor = DailyServiceNoteIngestor()
    notes = ingestor.load_notes("s3://service-notes/daily.csv")
    
    # 2. Cleaning
    cleaner = TextCleaner()
    raw_texts = [n['note'] for n in notes]
    clean_texts = cleaner.clean_batch(raw_texts)
    
    # 3. Topic Modeling
    tm = TopicModeler()
    topics, info = tm.fit_transform(clean_texts)
    print("Identified Topics:", info)
    
    # 4. Pattern Graph
    kg = KnowledgeGraph()
    kg.create_graph(notes, topics)
    patterns = kg.find_patterns()
    
    # 5. RCA & CAPA
    rca = RootCauseAnalyzer()
    capa_gen = CAPAGenerator()
    approval = ApprovalWorkflow()
    deployer = ModelDeployer()
    
    for pattern in patterns:
        print(f"\nProcessing Pattern: {pattern['pattern']}")
        analysis = rca.analyze(pattern)
        print(f"RCA: {analysis['cause']}")
        
        recommendation = capa_gen.generate_recommendation(analysis)
        print(f"CAPA: {recommendation['action']}")
        
        status = approval.process(recommendation)
        
        if status == "AUTO_APPROVED":
            deployer.deploy_spec(recommendation)
        else:
            print("Action queued for Design Team.")
            
    kg.close()
    print("\n=== Pipeline Complete ===")

if __name__ == "__main__":
    run_manufacturing_pipeline()
