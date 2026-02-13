@RestController
@RequestMapping("/api")
public class CalculationController {

    @PostMapping("/calculate")
    public ResponseEntity<Map<String, Object>> calculateRate(@RequestBody Map<String, Object> inputs) {
        // Your existing POST logic here
        double loanAmount = Double.parseDouble(inputs.get("loanAmount").toString());
        double loanTerm = Double.parseDouble(inputs.get("loanTerm").toString());
        double interestRate = Double.parseDouble(inputs.get("interestRate").toString());
        double rate = (loanAmount * interestRate * loanTerm) / 100;

        return ResponseEntity.ok(Map.of("rate", rate));
    }

    @GetMapping("/calculate")
    public ResponseEntity<String> getCalculateInfo() {
        return ResponseEntity.ok("Use POST to calculate rates with proper loan inputs.");
    }
}
