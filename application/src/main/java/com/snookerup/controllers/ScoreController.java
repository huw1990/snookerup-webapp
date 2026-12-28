package com.snookerup.controllers;

import com.snookerup.errorhandling.InvalidScoreException;
import com.snookerup.model.*;
import com.snookerup.model.db.Score;
import com.snookerup.model.db.nosql.Routine;
import com.snookerup.model.stats.ScoreStats;
import com.snookerup.services.RoutineService;
import com.snookerup.services.ScoreService;
import io.micrometer.core.instrument.MeterRegistry;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.Optional;

/**
 * Controller serving all routes related to scores.
 *
 * @author Huw
 */
@Controller
@Slf4j
@RequiredArgsConstructor
public class ScoreController {

    /** The value provided as a routine ID when looking to search across all routines, not a specific one. */
    public static final String DEFAULT_ROUTINE_ID = "all";

    /** A String format for the redirect when mandatory score params are missing. */
    protected static final String VIEW_SCORES_DEFAULT_REDIRECT =
            "redirect:/scores?routineId=%1$s&pageNumber=%2$s&from=%3$s&to=%4$s";

    /** A String format for the redirect when mandatory score params are missing. */
    protected static final String VIEW_STATS_DEFAULT_REDIRECT =
            "redirect:/scores/stats?routineId=%1$s&from=%2$s&to=%3$s";

    /** Redirect to use when handling a new score submitted by the user. */
    protected static final String ADD_SCORE_REDIRECT = "redirect:/addscore?routineId=";

    /** Error message to display in a banner when unable to save a user's score. */
    protected static final String UNABLE_TO_SAVE_SCORE_ERROR_MESSAGE =
            "Oops! Some entries weren't valid, please try again.";

    /** Success message to display in a banner when a user's score is saved to the DB. */
    protected static final String SUCCESSFUL_SAVE_SCORE_MESSAGE = "Great job! Your score was added successfully.";

    protected static final String NO_ROUTINE_PROVIDED_ERROR = "No routine provided. Stats can only be shown for a " +
            "specific routine and specific variations";

    private static final int NUM_OF_MONTHS_OF_SCORES_TO_SHOW = 3;

    /** Score service, used for adding and retrieving scores. */
    private final ScoreService scoreService;

    /** Routine service, used for getting information about routines. */
    private final RoutineService routineService;

    /** Micrometer registry for tracking metrics. */
    private final MeterRegistry meterRegistry;

    /**
     * Gets scores for a user, with filters applied based on request params. Note that of all parameters, routineId,
     * pageNumber, from, and to are required, and force a redirect with default values (of routine ID "all", page number
     * 1, and the previous week as a date range).
     * @param model The model, to add context
     * @param routineId Optional routine ID to search for. If not included, defaults to "all".
     * @param pageNumber Optional page number. If not included, defaults to 1.
     * @param from Optional from date. If not included, defaults to 1 week ago.
     * @param to Optional to date. If not included, defaults to now.
     * @param loop Optional param to search for scores with loop enabled.
     * @param cushionLimit Optional param to search for scores with set cushion limit.
     * @param unitNumber Optional param to search for scores with set unit number.
     * @param potInOrder Optional param to search for scores with pot in order enabled.
     * @param stayOnOneSideOfTable Optional param to search for scores with stay on one side of the table enabled.
     * @param ballStriking Optional param to search for scores with set ball striking.
     * @param user The current logged-in user
     * @return The view to load
     */
    @GetMapping("/scores")
    public String getScores(Model model,
                            @RequestParam Optional<String> routineId,
                            @RequestParam Optional<Integer> pageNumber,
                            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Optional<LocalDateTime> from,
                            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Optional<LocalDateTime> to,
                            @RequestParam Optional<Boolean> loop,
                            @RequestParam Optional<Integer> cushionLimit,
                            @RequestParam Optional<Integer> unitNumber,
                            @RequestParam Optional<Boolean> potInOrder,
                            @RequestParam Optional<Boolean> stayOnOneSideOfTable,
                            @RequestParam Optional<String> ballStriking,
                            @AuthenticationPrincipal OidcUser user) {
        Optional<Routine> routineFromId = Optional.empty();
        if (routineId.isPresent()) {
            routineFromId = routineService.getRoutineById(routineId.get());
        };
        if (routineId.isEmpty() || (!DEFAULT_ROUTINE_ID.equals(routineId.get()) && routineFromId.isEmpty())
                || pageNumber.isEmpty() || from.isEmpty() || to.isEmpty()) {
            log.debug("Getting scores with no params, redirecting with default params");
            // Get the required params as entered, or defaults if not provided
            String routineIdForRedirect = routineId.orElse(DEFAULT_ROUTINE_ID);
            Integer pageNumberForRedirect = pageNumber.orElse(1);
            LocalDateTime fromDateTimeForRedirect = from.orElse(LocalDateTime.now().minusMonths(NUM_OF_MONTHS_OF_SCORES_TO_SHOW).truncatedTo(ChronoUnit.MINUTES));
            LocalDateTime toDateTimeForRedirect = to.orElse(LocalDateTime.now().truncatedTo(ChronoUnit.MINUTES));
            String redirect = String.format(VIEW_SCORES_DEFAULT_REDIRECT,
                    routineIdForRedirect, pageNumberForRedirect, fromDateTimeForRedirect, toDateTimeForRedirect);
            log.debug("Redirecting to {}", redirect);
            return redirect;
        }
        ScorePageRequestParams params = new ScorePageRequestParams(user.getName(), routineId.get(),
                pageNumber.get(), from.get(), to.get(), loop.orElse(null), cushionLimit.orElse(null),
                unitNumber.orElse(null), potInOrder.orElse(null), stayOnOneSideOfTable.orElse(null),
                ballStriking.orElse(null));
        if (params.pageNumber() < 1) {
            // Page numbers start at 1, so send the user to the first page with the same filters
            String redirect = buildScoresPageRedirect(params, 1);
            log.debug("Page number {} is below 1, redirecting to {}", params.pageNumber(), redirect);
            return redirect;
        }
        ScorePage scorePage = scoreService.getScorePageForParams(params);
        if (scorePage.getTotalPages() > 0 && params.pageNumber() > scorePage.getTotalPages()) {
            // Page number is past the end of the results, so send the user to the last page with the same filters
            String redirect = buildScoresPageRedirect(params, scorePage.getTotalPages());
            log.debug("Page number {} is beyond the last page ({}), redirecting to {}", params.pageNumber(),
                    scorePage.getTotalPages(), redirect);
            return redirect;
        }
        routineFromId.ifPresent((routine) -> {
            log.debug("selectedRoutineId={}", routine.getRoutineId());
            model.addAttribute("selectedRoutineId", routine.getRoutineId());
            model.addAttribute("selectedRoutine", routine);
        });
        model.addAttribute("pageOfScores", scorePage);
        model.addAttribute("fromTime", String.valueOf(from.get()));
        model.addAttribute("toTime", String.valueOf(to.get()));
        return "scores/scores";
    }

    /**
     * Builds a redirect to the scores page for the provided params, but with a different page number. Any optional
     * variation filters are kept, so the user sees the same search.
     * @param params The params of the current request
     * @param pageNumber The page number to redirect to
     * @return The redirect view name
     */
    private String buildScoresPageRedirect(ScorePageRequestParams params, int pageNumber) {
        UriComponentsBuilder builder = UriComponentsBuilder.fromPath("/scores")
                .queryParam("routineId", params.routineId())
                .queryParam("pageNumber", pageNumber)
                .queryParam("from", params.from())
                .queryParam("to", params.to());
        if (params.loop() != null) {
            builder.queryParam("loop", params.loop());
        }
        if (params.cushionLimit() != null) {
            builder.queryParam("cushionLimit", params.cushionLimit());
        }
        if (params.unitNumber() != null) {
            builder.queryParam("unitNumber", params.unitNumber());
        }
        if (params.potInOrder() != null) {
            builder.queryParam("potInOrder", params.potInOrder());
        }
        if (params.stayOnOneSideOfTable() != null) {
            builder.queryParam("stayOnOneSideOfTable", params.stayOnOneSideOfTable());
        }
        if (params.ballStriking() != null) {
            builder.queryParam("ballStriking", params.ballStriking());
        }
        return "redirect:" + builder.encode().build().toUriString();
    }

    /**
     * Get the page to allow the user to add a new score to the DB.
     * @param model The model, to add context
     * @param routineId The requested routine ID, if provided
     * @param user The current logged-in user
     * @return The view to load
     */
    @GetMapping("/addscore")
    public String getAddNewScore(Model model,
                                 @RequestParam Optional<String> routineId,
                                 @AuthenticationPrincipal OidcUser user) {
        log.debug("getAddNewScore routineId = {}", routineId);
        Score score = new Score();
        routineId.ifPresent((id) -> {
            Optional<Routine> routineOpt = routineService.getRoutineById(id);
            routineOpt.ifPresent(routine -> {
                log.debug("selectedRoutineId={}", routine.getRoutineId());
                score.setRoutineId(id);
                model.addAttribute("selectedRoutineId", id);
                model.addAttribute("selectedRoutine", routine);
            });
        });
        score.setPlayerUsername(user.getName());
        model.addAttribute("score", score);
        return "scores/addScore";
    }

    /**
     * Handles a user submitting a new score to the DB.
     * @param scoreToBeAdded The score to add.
     * @param bindingResult The binding result, containing details of whether the provided score passed validation.
     * @param user The logged-in user making the request
     * @param model The model, to provide context about the page we will return.
     * @param redirectAttributes Redirect attributes, used for flash messages
     * @return The view to load after the score submission operation is processed
     */
    @PostMapping("/addscore")
    public String addScore(
            @Valid Score scoreToBeAdded,
            BindingResult bindingResult,
            @AuthenticationPrincipal OidcUser user,
            Model model,
            RedirectAttributes redirectAttributes
    ) {
        log.debug("scoreToBeAdded={}", scoreToBeAdded);
        if (bindingResult.hasErrors()) {
            /*
             * Score is invalid since it has binding errors - don't re render with those errors, since the score input
             * form is just a series of checkboxes and input fields with validation (so in theory all binding errors
             * would be the result of users tampering with the form inputs in client code), so instead just display an
             * error banner and get the user to re-enter their details.
             */
            log.debug("Have binding errors (bindingResult={}), displaying error message", bindingResult);
            redirectAttributes.addFlashAttribute("message", UNABLE_TO_SAVE_SCORE_ERROR_MESSAGE);
            redirectAttributes.addFlashAttribute("messageType", "danger");
            return ADD_SCORE_REDIRECT + scoreToBeAdded.getRoutineId();
        } else {
            boolean addedScoreSuccessfully = false;
            if (user.getName().equals(scoreToBeAdded.getPlayerUsername())) {
                if (scoreToBeAdded.getNote() != null && scoreToBeAdded.getNote().isBlank()) {
                    scoreToBeAdded.setNote(null);
                }
                try {
                    Score savedScore = scoreService.saveNewScore(scoreToBeAdded);
                    meterRegistry.gauge("snookerup.score.created", 1);
                    addedScoreSuccessfully = true;
                    log.debug("Score added to DB successfully, score={}", savedScore);
                    redirectAttributes.addFlashAttribute("message", SUCCESSFUL_SAVE_SCORE_MESSAGE);
                    redirectAttributes.addFlashAttribute("messageType", "success");
                } catch (InvalidScoreException ex) {
                    log.debug("Invalid score, was not added to DB, ex=", ex);
                }
            } else {
                log.debug("Player username on score to add ({}) doesn't match logged in user ({}), so not adding to DB",
                        scoreToBeAdded.getPlayerUsername(), user.getName());
            }
            if (!addedScoreSuccessfully) {
                log.debug("Couldn't add score to DB, displaying error message");
                redirectAttributes.addFlashAttribute("message", UNABLE_TO_SAVE_SCORE_ERROR_MESSAGE);
                redirectAttributes.addFlashAttribute("messageType", "danger");
                return ADD_SCORE_REDIRECT + scoreToBeAdded.getRoutineId();
            }
        }

        // Always redirect back to the add score page, regardless of success or failure
        return ADD_SCORE_REDIRECT + scoreToBeAdded.getRoutineId();
    }

    @GetMapping("/scores/stats")
    public String getScoreStats(Model model,
                                @RequestParam Optional<String> routineId,
                                @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Optional<LocalDateTime> from,
                                @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Optional<LocalDateTime> to,
                                @RequestParam Optional<Boolean> loop,
                                @RequestParam Optional<Integer> cushionLimit,
                                @RequestParam Optional<Integer> unitNumber,
                                @RequestParam Optional<Boolean> potInOrder,
                                @RequestParam Optional<Boolean> stayOnOneSideOfTable,
                                @RequestParam Optional<String> ballStriking,
                                @AuthenticationPrincipal OidcUser user) {
        if (routineId.isEmpty()) {
            model.addAttribute("noRoutineProvidedError", NO_ROUTINE_PROVIDED_ERROR);
            return "scores/stats";
        }
        if (from.isEmpty() || to.isEmpty()) {
            LocalDateTime fromParam = null;
            LocalDateTime toParam = null;
            if (from.isEmpty() && to.isEmpty()) {
                // No dates provided, so just look at the last few months
                fromParam = LocalDateTime.now().minusMonths(NUM_OF_MONTHS_OF_SCORES_TO_SHOW).truncatedTo(ChronoUnit.MINUTES);
                toParam = LocalDateTime.now().truncatedTo(ChronoUnit.MINUTES);
            } else if (from.isPresent() && to.isEmpty()) {
                // Have From but no To, so set To to now
                fromParam = from.get();
                toParam = LocalDateTime.now().truncatedTo(ChronoUnit.MINUTES);
            } else if (from.isEmpty() && to.isPresent()) {
                // Have To but no From, so set From to few months before To
                toParam = to.get();
                fromParam = to.get().minusMonths(NUM_OF_MONTHS_OF_SCORES_TO_SHOW).truncatedTo(ChronoUnit.MINUTES);
            }
            String redirect = String.format(VIEW_STATS_DEFAULT_REDIRECT, routineId.get(), fromParam, toParam);
            if (loop.isPresent()) {
                redirect = redirect + "&loop=" + loop.get();
            }
            if (cushionLimit.isPresent()) {
                redirect = redirect + "&cushionLimit=" + cushionLimit.get();
            }
            if (unitNumber.isPresent()) {
                redirect = redirect + "&unitNumber=" + unitNumber.get();
            }
            if (potInOrder.isPresent()) {
                redirect = redirect + "&potInOrder=" + potInOrder.get();
            }
            if (stayOnOneSideOfTable.isPresent()) {
                redirect = redirect + "&stayOnOneSideOfTable=" + stayOnOneSideOfTable.get();
            }
            if (ballStriking.isPresent()) {
                redirect = redirect + "&ballStriking=" + ballStriking.get();
            }
            log.debug("Redirecting to {}", redirect);
            return redirect;
        }
        ScoreStatsRequestParams params = new ScoreStatsRequestParams(user.getName(), routineId.get(),
                from.get(), to.get(), loop.orElse(null), cushionLimit.orElse(null),
                unitNumber.orElse(null), potInOrder.orElse(null), stayOnOneSideOfTable.orElse(null),
                ballStriking.orElse(null));
        ScoreStats scoreStats = scoreService.getStatsForParams(params);
        model.addAttribute("stats", scoreStats);
        return "scores/stats";
    }

    /**
     * Handles the AJAX request to load the input fields for only those variations that apply to the provided routine.
     * @param model The model, to add context for the view we're going to load
     * @param routineId The routine ID the score is being submitted against.
     * @return The view to load
     */
    @GetMapping("/addscore-variations-frag")
    public String getVariationsForRoutineFragment(Model model, @RequestParam String routineId) {
        log.debug("getVariationsForRoutineFragment routineId={}", routineId);
        Optional<Routine> routineOpt = routineService.getRoutineById(routineId);
        routineOpt.ifPresent(routine -> {
            model.addAttribute("selectedRoutineId", routineId);
            model.addAttribute("selectedRoutine", routine);
        });
        return "fragments/addScoreVariations :: scoreVariations";
    }
}
