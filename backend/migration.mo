import List "mo:core/List";
module {
  type Feedback = {
    text : Text;
    timestamp : Int;
  };

  type OldActor = {
    feedbackList : List.List<Feedback>;
    minWords : Nat;
    maxWords : Nat;
  };

  // since all persistent variables are intentionally removed,
  // the migration can simply return the new empty actor state.
  public func run(_ : OldActor) : {} {
    {};
  };
};
