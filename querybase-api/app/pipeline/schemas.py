from dataclasses import dataclass, field
from enum import Enum
from typing import List, Dict, Any

class Intent(str, Enum):
    """The intent of a user's query."""
    PRODUCT_RECOMMENDATION = "product_recommendation"
    TROUBLESHOOTING = "troubleshooting"
    GENERAL_QUERY = "general_query"

class Topic(str, Enum):
    """The topic of a user's query."""
    HARDWARE_SPECIFICATION = "hardware_specification"
    LOGISTICS = "logistics"
    UNKNOWN = "unknown"

@dataclass(frozen=True, slots=True) # Adding slots=True for our memory-optimization note parity!
class QueryClassification:
    """A user's query."""
    primary_intent: Intent
    inferred_topic: Topic = Topic.UNKNOWN  # <--- FIXED: Type is Topic, Default is Topic.UNKNOWN
    extracted_entities: List[str] = field(default_factory=list)
    numerical_constraints: Dict[str, Any] = field(default_factory=dict)